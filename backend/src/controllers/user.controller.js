const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { signToken } = require('../utils/token');
const { sanitizeUser, transformComment, transformWishlistItem } = require('../utils/transformers');
const { gameInclude } = require('../services/game.service');

const listUsers = asyncHandler(async (req, res) => {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  });

  res.json(users.map(sanitizeUser));
});

const getUserById = asyncHandler(async (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  if (Number.isNaN(id)) {
    throw new AppError('Invalid user id', 400);
  }

  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      wishlists: {
        orderBy: { createdAt: 'desc' },
        include: {
          game: {
            include: gameInclude,
          },
        },
      },
      comments: {
        orderBy: { createdAt: 'desc' },
        include: {
          user: true,
          game: {
            select: {
              id: true,
              title: true,
              slug: true,
            },
          },
        },
      },
    },
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json({
    user: sanitizeUser(user),
    wishlist: user.wishlists.map(transformWishlistItem),
    comments: user.comments.map(transformComment),
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const currentUser = await prisma.user.findUnique({
    where: { id: req.user.id },
  });

  if (!currentUser) {
    throw new AppError('User not found', 404);
  }

  const { username, email, avatarUrl } = req.body;

  if (email && email !== currentUser.email) {
    const emailOwner = await prisma.user.findUnique({ where: { email } });

    if (emailOwner) {
      throw new AppError('Email is already in use', 409);
    }
  }

  if (username && username !== currentUser.username) {
    const usernameOwner = await prisma.user.findUnique({ where: { username } });

    if (usernameOwner) {
      throw new AppError('Username is already in use', 409);
    }
  }

  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: {
      username: username || currentUser.username,
      email: email || currentUser.email,
      avatarUrl: avatarUrl ?? currentUser.avatarUrl,
    },
  });

  res.json({
    message: 'Profile updated successfully',
    token: signToken(user),
    user: sanitizeUser(user),
  });
});

const deleteUser = asyncHandler(async (req, res) => {
  const id = Number.parseInt(req.params.id, 10);

  if (Number.isNaN(id)) {
    throw new AppError('Invalid user id', 400);
  }

  if (id === req.user.id) {
    throw new AppError('Admin cannot delete the currently signed-in account', 400);
  }

  await prisma.user.delete({
    where: { id },
  });

  res.json({ message: 'User deleted successfully' });
});

module.exports = { listUsers, getUserById, updateProfile, deleteUser };

const bcrypt = require('bcrypt');
const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { signToken } = require('../utils/token');
const { sanitizeUser, transformComment, transformWishlistItem } = require('../utils/transformers');
const { gameInclude } = require('../services/game.service');

const register = asyncHandler(async (req, res) => {
  const { username, email, password, avatarUrl } = req.body;

  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
  });

  if (existingUser) {
    throw new AppError('User with this email or username already exists', 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      passwordHash,
      avatarUrl,
    },
  });

  res.status(201).json({
    message: 'Registration successful',
    token: signToken(user),
    user: sanitizeUser(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const matches = await bcrypt.compare(password, user.passwordHash);

  if (!matches) {
    throw new AppError('Invalid credentials', 401);
  }

  res.json({
    message: 'Login successful',
    token: signToken(user),
    user: sanitizeUser(user),
  });
});

const me = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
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

module.exports = { register, login, me };

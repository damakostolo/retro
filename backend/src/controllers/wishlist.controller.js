const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { gameInclude } = require('../services/game.service');
const { transformWishlistItem } = require('../utils/transformers');

const parseGameId = (value) => {
  const gameId = Number.parseInt(value, 10);

  if (Number.isNaN(gameId)) {
    throw new AppError('Invalid game id', 400);
  }

  return gameId;
};

const listWishlist = asyncHandler(async (req, res) => {
  const wishlist = await prisma.wishlist.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      game: {
        include: gameInclude,
      },
    },
  });

  res.json(wishlist.map(transformWishlistItem));
});

const addToWishlist = asyncHandler(async (req, res) => {
  const gameId = parseGameId(req.params.gameId);
  const game = await prisma.game.findUnique({
    where: { id: gameId },
    select: { id: true },
  });

  if (!game) {
    throw new AppError('Game not found', 404);
  }

  const existingEntry = await prisma.wishlist.findUnique({
    where: {
      userId_gameId: {
        userId: req.user.id,
        gameId,
      },
    },
  });

  if (existingEntry) {
    throw new AppError('Game is already in wishlist', 409);
  }

  const item = await prisma.wishlist.create({
    data: {
      userId: req.user.id,
      gameId,
    },
    include: {
      game: {
        include: gameInclude,
      },
    },
  });

  res.status(201).json({
    message: 'Game added to wishlist',
    item: transformWishlistItem(item),
  });
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const gameId = parseGameId(req.params.gameId);
  const existingEntry = await prisma.wishlist.findUnique({
    where: {
      userId_gameId: {
        userId: req.user.id,
        gameId,
      },
    },
  });

  if (!existingEntry) {
    throw new AppError('Wishlist entry not found', 404);
  }

  await prisma.wishlist.delete({
    where: { id: existingEntry.id },
  });

  res.json({ message: 'Game removed from wishlist' });
});

module.exports = { listWishlist, addToWishlist, removeFromWishlist };

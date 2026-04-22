const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { getPagination } = require('../utils/pagination');
const { buildUniqueGameSlug } = require('../utils/slug');
const { transformGame } = require('../utils/transformers');
const {
  buildGameWhere,
  buildOrderBy,
  gameInclude,
  ensureRelationIdsExist,
} = require('../services/game.service');

const parseId = (value) => {
  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed)) {
    throw new AppError('Invalid resource id', 400);
  }

  return parsed;
};

const parseFeatured = (value) => value === true || value === 'true';

const listGames = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);
  const where = buildGameWhere(req.query);
  const orderBy = buildOrderBy(req.query.sortBy, req.query.order);

  const [total, games] = await prisma.$transaction([
    prisma.game.count({ where }),
    prisma.game.findMany({
      where,
      include: gameInclude,
      orderBy,
      skip,
      take: limit,
    }),
  ]);

  res.json({
    items: games.map(transformGame),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
});

const getGameById = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  const game = await prisma.game.findUnique({
    where: { id },
    include: gameInclude,
  });

  if (!game) {
    throw new AppError('Game not found', 404);
  }

  res.json(transformGame(game));
});

const getGameBySlug = asyncHandler(async (req, res) => {
  const game = await prisma.game.findUnique({
    where: { slug: req.params.slug },
    include: gameInclude,
  });

  if (!game) {
    throw new AppError('Game not found', 404);
  }

  res.json(transformGame(game));
});

const createGame = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    releaseYear,
    developer,
    publisher,
    coverImageUrl,
    downloadUrl,
    rating,
    featured,
    screenshots = [],
    genreIds,
    platformIds,
  } = req.body;

  const normalizedGenreIds = [...new Set(genreIds.map(Number))];
  const normalizedPlatformIds = [...new Set(platformIds.map(Number))];
  const relationStatus = await ensureRelationIdsExist(normalizedGenreIds, normalizedPlatformIds);

  if (!relationStatus.validGenres || !relationStatus.validPlatforms) {
    throw new AppError('Invalid genre or platform selection', 400);
  }

  const slug = await buildUniqueGameSlug(prisma, title);

  const game = await prisma.game.create({
    data: {
      title,
      slug,
      description,
      releaseYear: Number(releaseYear),
      developer,
      publisher,
      coverImageUrl,
      downloadUrl,
      rating: Number(rating),
      featured: parseFeatured(featured),
      screenshots,
      genres: {
        create: normalizedGenreIds.map((genreId) => ({ genreId })),
      },
      platforms: {
        create: normalizedPlatformIds.map((platformId) => ({ platformId })),
      },
    },
    include: gameInclude,
  });

  res.status(201).json({
    message: 'Game created successfully',
    game: transformGame(game),
  });
});

const updateGame = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const existingGame = await prisma.game.findUnique({ where: { id } });

  if (!existingGame) {
    throw new AppError('Game not found', 404);
  }

  const {
    title,
    description,
    releaseYear,
    developer,
    publisher,
    coverImageUrl,
    downloadUrl,
    rating,
    featured,
    screenshots = [],
    genreIds,
    platformIds,
  } = req.body;

  const normalizedGenreIds = [...new Set(genreIds.map(Number))];
  const normalizedPlatformIds = [...new Set(platformIds.map(Number))];
  const relationStatus = await ensureRelationIdsExist(normalizedGenreIds, normalizedPlatformIds);

  if (!relationStatus.validGenres || !relationStatus.validPlatforms) {
    throw new AppError('Invalid genre or platform selection', 400);
  }

  const slug =
    title === existingGame.title ? existingGame.slug : await buildUniqueGameSlug(prisma, title, id);

  const game = await prisma.game.update({
    where: { id },
    data: {
      title,
      slug,
      description,
      releaseYear: Number(releaseYear),
      developer,
      publisher,
      coverImageUrl,
      downloadUrl,
      rating: Number(rating),
      featured: parseFeatured(featured),
      screenshots,
      genres: {
        deleteMany: {},
        create: normalizedGenreIds.map((genreId) => ({ genreId })),
      },
      platforms: {
        deleteMany: {},
        create: normalizedPlatformIds.map((platformId) => ({ platformId })),
      },
    },
    include: gameInclude,
  });

  res.json({
    message: 'Game updated successfully',
    game: transformGame(game),
  });
});

const deleteGame = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  await prisma.game.delete({
    where: { id },
  });

  res.json({ message: 'Game deleted successfully' });
});

module.exports = {
  listGames,
  getGameById,
  getGameBySlug,
  createGame,
  updateGame,
  deleteGame,
};

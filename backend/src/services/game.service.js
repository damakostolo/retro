const prisma = require('../config/prisma');

const parseCsv = (value) =>
  String(value || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

const buildGameWhere = (query) => {
  const search = query.search?.trim();
  const genres = parseCsv(query.genre);
  const platforms = parseCsv(query.platform);
  const years = parseCsv(query.year)
    .map((value) => Number.parseInt(value, 10))
    .filter((value) => !Number.isNaN(value));
  const developer = query.developer?.trim();
  const publisher = query.publisher?.trim();
  const featured = query.featured;

  const where = {};

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { developer: { contains: search, mode: 'insensitive' } },
      { publisher: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (genres.length > 0) {
    where.genres = {
      some: {
        genre: {
          slug: { in: genres },
        },
      },
    };
  }

  if (platforms.length > 0) {
    where.platforms = {
      some: {
        platform: {
          slug: { in: platforms },
        },
      },
    };
  }

  if (years.length > 0) {
    where.releaseYear = { in: years };
  }

  if (developer) {
    where.developer = { contains: developer, mode: 'insensitive' };
  }

  if (publisher) {
    where.publisher = { contains: publisher, mode: 'insensitive' };
  }

  if (featured === 'true') {
    where.featured = true;
  }

  return where;
};

const buildOrderBy = (sortBy, order) => {
  const sortMap = {
    title: 'title',
    year: 'releaseYear',
    rating: 'rating',
    createdAt: 'createdAt',
  };

  const field = sortMap[sortBy] || 'createdAt';
  const direction = order === 'asc' ? 'asc' : 'desc';

  return { [field]: direction };
};

const gameInclude = {
  genres: {
    include: {
      genre: true,
    },
  },
  platforms: {
    include: {
      platform: true,
    },
  },
  _count: {
    select: {
      comments: true,
    },
  },
};

const ensureRelationIdsExist = async (genreIds, platformIds) => {
  const [genresCount, platformsCount] = await prisma.$transaction([
    prisma.genre.count({
      where: {
        id: { in: genreIds },
      },
    }),
    prisma.platform.count({
      where: {
        id: { in: platformIds },
      },
    }),
  ]);

  return {
    validGenres: genresCount === genreIds.length,
    validPlatforms: platformsCount === platformIds.length,
  };
};

module.exports = {
  buildGameWhere,
  buildOrderBy,
  gameInclude,
  ensureRelationIdsExist,
};

const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { createSlug } = require('../utils/slug');

const parseId = (value) => {
  const id = Number.parseInt(value, 10);

  if (Number.isNaN(id)) {
    throw new AppError('Invalid genre id', 400);
  }

  return id;
};

const listGenres = asyncHandler(async (req, res) => {
  const genres = await prisma.genre.findMany({
    orderBy: { name: 'asc' },
  });

  res.json(genres);
});

const createGenre = asyncHandler(async (req, res) => {
  const name = req.body.name.trim();
  const genre = await prisma.genre.create({
    data: {
      name,
      slug: createSlug(name),
    },
  });

  res.status(201).json({
    message: 'Genre created successfully',
    genre,
  });
});

const updateGenre = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const name = req.body.name.trim();

  const genre = await prisma.genre.update({
    where: { id },
    data: {
      name,
      slug: createSlug(name),
    },
  });

  res.json({
    message: 'Genre updated successfully',
    genre,
  });
});

const deleteGenre = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const linkedGames = await prisma.gameGenre.count({
    where: { genreId: id },
  });

  if (linkedGames > 0) {
    throw new AppError('Cannot delete a genre that is assigned to games', 400);
  }

  await prisma.genre.delete({
    where: { id },
  });

  res.json({ message: 'Genre deleted successfully' });
});

module.exports = { listGenres, createGenre, updateGenre, deleteGenre };

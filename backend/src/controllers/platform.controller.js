const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { createSlug } = require('../utils/slug');

const parseId = (value) => {
  const id = Number.parseInt(value, 10);

  if (Number.isNaN(id)) {
    throw new AppError('Invalid platform id', 400);
  }

  return id;
};

const listPlatforms = asyncHandler(async (req, res) => {
  const platforms = await prisma.platform.findMany({
    orderBy: { name: 'asc' },
  });

  res.json(platforms);
});

const createPlatform = asyncHandler(async (req, res) => {
  const name = req.body.name.trim();

  const platform = await prisma.platform.create({
    data: {
      name,
      slug: createSlug(name),
      manufacturer: req.body.manufacturer.trim(),
    },
  });

  res.status(201).json({
    message: 'Platform created successfully',
    platform,
  });
});

const updatePlatform = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const name = req.body.name.trim();

  const platform = await prisma.platform.update({
    where: { id },
    data: {
      name,
      slug: createSlug(name),
      manufacturer: req.body.manufacturer.trim(),
    },
  });

  res.json({
    message: 'Platform updated successfully',
    platform,
  });
});

const deletePlatform = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const linkedGames = await prisma.gamePlatform.count({
    where: { platformId: id },
  });

  if (linkedGames > 0) {
    throw new AppError('Cannot delete a platform that is assigned to games', 400);
  }

  await prisma.platform.delete({
    where: { id },
  });

  res.json({ message: 'Platform deleted successfully' });
});

module.exports = {
  listPlatforms,
  createPlatform,
  updatePlatform,
  deletePlatform,
};

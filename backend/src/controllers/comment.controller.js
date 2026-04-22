const prisma = require('../config/prisma');
const AppError = require('../utils/app-error');
const asyncHandler = require('../utils/async-handler');
const { transformComment } = require('../utils/transformers');

const parseId = (value, entity) => {
  const id = Number.parseInt(value, 10);

  if (Number.isNaN(id)) {
    throw new AppError(`Invalid ${entity} id`, 400);
  }

  return id;
};

const listGameComments = asyncHandler(async (req, res) => {
  const gameId = parseId(req.params.id, 'game');
  const game = await prisma.game.findUnique({
    where: { id: gameId },
    select: { id: true },
  });

  if (!game) {
    throw new AppError('Game not found', 404);
  }

  const comments = await prisma.comment.findMany({
    where: { gameId },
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
    orderBy: { createdAt: 'desc' },
  });

  res.json(comments.map(transformComment));
});

const listAllComments = asyncHandler(async (req, res) => {
  const comments = await prisma.comment.findMany({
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
    orderBy: { createdAt: 'desc' },
  });

  res.json(comments.map(transformComment));
});

const createComment = asyncHandler(async (req, res) => {
  const gameId = parseId(req.params.id, 'game');
  const game = await prisma.game.findUnique({
    where: { id: gameId },
    select: { id: true },
  });

  if (!game) {
    throw new AppError('Game not found', 404);
  }

  const comment = await prisma.comment.create({
    data: {
      content: req.body.content.trim(),
      userId: req.user.id,
      gameId,
    },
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
  });

  res.status(201).json({
    message: 'Comment added successfully',
    comment: transformComment(comment),
  });
});

const updateComment = asyncHandler(async (req, res) => {
  const commentId = parseId(req.params.id, 'comment');
  const existingComment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!existingComment) {
    throw new AppError('Comment not found', 404);
  }

  if (existingComment.userId !== req.user.id && req.user.role !== 'ADMIN') {
    throw new AppError('Forbidden', 403);
  }

  const comment = await prisma.comment.update({
    where: { id: commentId },
    data: { content: req.body.content.trim() },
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
  });

  res.json({
    message: 'Comment updated successfully',
    comment: transformComment(comment),
  });
});

const deleteComment = asyncHandler(async (req, res) => {
  const commentId = parseId(req.params.id, 'comment');
  const existingComment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!existingComment) {
    throw new AppError('Comment not found', 404);
  }

  if (existingComment.userId !== req.user.id && req.user.role !== 'ADMIN') {
    throw new AppError('Forbidden', 403);
  }

  await prisma.comment.delete({
    where: { id: commentId },
  });

  res.json({ message: 'Comment deleted successfully' });
});

module.exports = {
  listAllComments,
  listGameComments,
  createComment,
  updateComment,
  deleteComment,
};

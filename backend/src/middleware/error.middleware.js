const { Prisma } = require('@prisma/client');
const AppError = require('../utils/app-error');

const errorMiddleware = (error, req, res, next) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      return res.status(409).json({
        message: 'Resource already exists',
        meta: error.meta,
      });
    }

    if (error.code === 'P2025') {
      return res.status(404).json({ message: 'Resource not found' });
    }
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
      errors: error.details,
    });
  }

  console.error(error);

  return res.status(500).json({
    message: 'Internal server error',
  });
};

module.exports = { errorMiddleware };

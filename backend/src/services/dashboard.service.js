const prisma = require('../config/prisma');
const { sanitizeUser, transformComment } = require('../utils/transformers');

const getDashboardStats = async () => {
  const [gamesCount, usersCount, commentsCount, wishlistCount, latestUsers, latestComments] =
    await prisma.$transaction([
      prisma.game.count(),
      prisma.user.count(),
      prisma.comment.count(),
      prisma.wishlist.count(),
      prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.comment.findMany({
        take: 5,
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
      }),
    ]);

  return {
    counts: {
      games: gamesCount,
      users: usersCount,
      comments: commentsCount,
      wishlistEntries: wishlistCount,
    },
    latestUsers: latestUsers.map(sanitizeUser),
    latestComments: latestComments.map(transformComment),
  };
};

module.exports = { getDashboardStats };

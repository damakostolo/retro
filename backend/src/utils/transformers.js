const sanitizeUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role,
  avatarUrl: user.avatarUrl,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const transformGame = (game) => ({
  id: game.id,
  title: game.title,
  slug: game.slug,
  description: game.description,
  releaseYear: game.releaseYear,
  developer: game.developer,
  publisher: game.publisher,
  coverImageUrl: game.coverImageUrl,
  downloadUrl: game.downloadUrl,
  rating: game.rating,
  featured: game.featured,
  screenshots: game.screenshots,
  createdAt: game.createdAt,
  updatedAt: game.updatedAt,
  genres: (game.genres || []).map((entry) => entry.genre || entry),
  platforms: (game.platforms || []).map((entry) => entry.platform || entry),
  commentCount: game._count?.comments ?? 0,
});

const transformComment = (comment) => ({
  id: comment.id,
  content: comment.content,
  createdAt: comment.createdAt,
  updatedAt: comment.updatedAt,
  user: comment.user ? sanitizeUser(comment.user) : null,
  game: comment.game
    ? {
        id: comment.game.id,
        title: comment.game.title,
        slug: comment.game.slug,
      }
    : null,
});

const transformWishlistItem = (item) => ({
  id: item.id,
  createdAt: item.createdAt,
  game: item.game ? transformGame(item.game) : null,
});

module.exports = {
  sanitizeUser,
  transformGame,
  transformComment,
  transformWishlistItem,
};

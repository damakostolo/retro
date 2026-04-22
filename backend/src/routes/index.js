const express = require('express');
const authRoutes = require('./auth.routes');
const gameRoutes = require('./game.routes');
const genreRoutes = require('./genre.routes');
const platformRoutes = require('./platform.routes');
const commentRoutes = require('./comment.routes');
const wishlistRoutes = require('./wishlist.routes');
const userRoutes = require('./user.routes');
const adminRoutes = require('./admin.routes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.use('/auth', authRoutes);
router.use('/games', gameRoutes);
router.use('/', commentRoutes);
router.use('/genres', genreRoutes);
router.use('/platforms', platformRoutes);
router.use('/wishlist', wishlistRoutes);
router.use('/users', userRoutes);
router.use('/admin', adminRoutes);

module.exports = router;

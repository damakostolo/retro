const express = require('express');
const {
  listWishlist,
  addToWishlist,
  removeFromWishlist,
} = require('../controllers/wishlist.controller');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(requireAuth);
router.get('/', listWishlist);
router.post('/:gameId', addToWishlist);
router.delete('/:gameId', removeFromWishlist);

module.exports = router;

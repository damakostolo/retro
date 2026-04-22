const express = require('express');
const {
  listGames,
  getGameById,
  getGameBySlug,
  createGame,
  updateGame,
  deleteGame,
} = require('../controllers/game.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const { validate } = require('../middleware/validate.middleware');
const { gameValidator } = require('../validators/game.validator');

const router = express.Router();

router.get('/', listGames);
router.get('/slug/:slug', getGameBySlug);
router.get('/:id', getGameById);
router.post('/', requireAuth, authorize('ADMIN'), gameValidator, validate, createGame);
router.put('/:id', requireAuth, authorize('ADMIN'), gameValidator, validate, updateGame);
router.delete('/:id', requireAuth, authorize('ADMIN'), deleteGame);

module.exports = router;

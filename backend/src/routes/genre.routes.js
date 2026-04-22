const express = require('express');
const {
  listGenres,
  createGenre,
  updateGenre,
  deleteGenre,
} = require('../controllers/genre.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const { validate } = require('../middleware/validate.middleware');
const { genreValidator } = require('../validators/genre.validator');

const router = express.Router();

router.get('/', listGenres);
router.post('/', requireAuth, authorize('ADMIN'), genreValidator, validate, createGenre);
router.put('/:id', requireAuth, authorize('ADMIN'), genreValidator, validate, updateGenre);
router.delete('/:id', requireAuth, authorize('ADMIN'), deleteGenre);

module.exports = router;

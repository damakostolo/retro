const express = require('express');
const {
  listPlatforms,
  createPlatform,
  updatePlatform,
  deletePlatform,
} = require('../controllers/platform.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const { validate } = require('../middleware/validate.middleware');
const { platformValidator } = require('../validators/platform.validator');

const router = express.Router();

router.get('/', listPlatforms);
router.post('/', requireAuth, authorize('ADMIN'), platformValidator, validate, createPlatform);
router.put('/:id', requireAuth, authorize('ADMIN'), platformValidator, validate, updatePlatform);
router.delete('/:id', requireAuth, authorize('ADMIN'), deletePlatform);

module.exports = router;

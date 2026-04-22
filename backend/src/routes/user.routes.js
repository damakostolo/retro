const express = require('express');
const {
  listUsers,
  getUserById,
  updateProfile,
  deleteUser,
} = require('../controllers/user.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const { validate } = require('../middleware/validate.middleware');
const { updateProfileValidator } = require('../validators/user.validator');

const router = express.Router();

router.put('/profile', requireAuth, updateProfileValidator, validate, updateProfile);
router.get('/', requireAuth, authorize('ADMIN'), listUsers);
router.get('/:id', requireAuth, authorize('ADMIN'), getUserById);
router.delete('/:id', requireAuth, authorize('ADMIN'), deleteUser);

module.exports = router;

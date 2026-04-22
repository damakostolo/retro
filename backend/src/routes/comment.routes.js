const express = require('express');
const {
  listAllComments,
  listGameComments,
  createComment,
  updateComment,
  deleteComment,
} = require('../controllers/comment.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');
const { validate } = require('../middleware/validate.middleware');
const { commentValidator } = require('../validators/comment.validator');

const router = express.Router();

router.get('/comments', requireAuth, authorize('ADMIN'), listAllComments);
router.get('/games/:id/comments', listGameComments);
router.post('/games/:id/comments', requireAuth, commentValidator, validate, createComment);
router.put('/comments/:id', requireAuth, commentValidator, validate, updateComment);
router.delete('/comments/:id', requireAuth, deleteComment);

module.exports = router;

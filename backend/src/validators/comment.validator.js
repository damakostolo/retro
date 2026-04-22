const { body } = require('express-validator');

const commentValidator = [
  body('content')
    .trim()
    .isLength({ min: 4, max: 500 })
    .withMessage('Comment must be between 4 and 500 characters'),
];

module.exports = { commentValidator };

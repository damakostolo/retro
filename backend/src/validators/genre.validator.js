const { body } = require('express-validator');

const genreValidator = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Genre name must be between 2 and 50 characters'),
];

module.exports = { genreValidator };

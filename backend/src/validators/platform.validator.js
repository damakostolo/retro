const { body } = require('express-validator');

const platformValidator = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Platform name must be between 2 and 60 characters'),
  body('manufacturer')
    .trim()
    .isLength({ min: 2, max: 80 })
    .withMessage('Manufacturer must be between 2 and 80 characters'),
];

module.exports = { platformValidator };

const { body } = require('express-validator');

const updateProfileValidator = [
  body('username')
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Email must be valid')
    .normalizeEmail(),
  body('avatarUrl')
    .optional({ values: 'falsy' })
    .trim()
    .isURL()
    .withMessage('Avatar URL must be valid'),
];

module.exports = { updateProfileValidator };

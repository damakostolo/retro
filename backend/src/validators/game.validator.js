const { body } = require('express-validator');

const gameValidator = [
  body('title')
    .trim()
    .isLength({ min: 2, max: 140 })
    .withMessage('Title must be between 2 and 140 characters'),
  body('description')
    .trim()
    .isLength({ min: 20 })
    .withMessage('Description must be at least 20 characters long'),
  body('releaseYear')
    .isInt({ min: 1970, max: 2010 })
    .withMessage('Release year must be between 1970 and 2010'),
  body('developer')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Developer must be between 2 and 100 characters'),
  body('publisher')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Publisher must be between 2 and 100 characters'),
  body('coverImageUrl').trim().isURL().withMessage('Cover image URL must be valid'),
  body('downloadUrl')
    .optional({ values: 'falsy' })
    .trim()
    .isURL()
    .withMessage('Download URL must be valid'),
  body('rating').isFloat({ min: 0, max: 10 }).withMessage('Rating must be between 0 and 10'),
  body('featured').optional().isBoolean().withMessage('Featured must be boolean'),
  body('genreIds').isArray({ min: 1 }).withMessage('At least one genre is required'),
  body('genreIds.*').isInt({ min: 1 }).withMessage('Genre IDs must be numeric'),
  body('platformIds').isArray({ min: 1 }).withMessage('At least one platform is required'),
  body('platformIds.*').isInt({ min: 1 }).withMessage('Platform IDs must be numeric'),
  body('screenshots')
    .optional()
    .isArray({ max: 6 })
    .withMessage('Screenshots must be an array with up to 6 items'),
  body('screenshots.*').optional().isURL().withMessage('Screenshot URLs must be valid'),
];

module.exports = { gameValidator };

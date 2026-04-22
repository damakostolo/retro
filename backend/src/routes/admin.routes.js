const express = require('express');
const { getStats } = require('../controllers/admin.controller');
const { requireAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

const router = express.Router();

router.get('/stats', requireAuth, authorize('ADMIN'), getStats);

module.exports = router;

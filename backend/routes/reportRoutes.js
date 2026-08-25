const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { getSummary, getCategoryBreakdown } = require('../controllers/reportController');

router.use(protect);

router.get('/summary', getSummary);
router.get('/category-breakdown', getCategoryBreakdown);

module.exports = router;
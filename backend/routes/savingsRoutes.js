const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { createSavingsGoal, getSavingsGoals, updateSavingsGoal, deleteSavingsGoal } = require('../controllers/savingsController');

router.use(protect);

router.post('/', createSavingsGoal);
router.get('/', getSavingsGoals);
router.put('/:id', updateSavingsGoal);
router.delete('/:id', deleteSavingsGoal);

module.exports = router;
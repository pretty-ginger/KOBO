const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

const {
  createTransaction,
  getTransactions,
  getTransactionByDate,
  updateTransaction,
  deleteTransaction
} = require('../controllers/transactionController');

router.use(protect);

router.post('/', createTransaction);
router.get('/', getTransactions);
router.get('/date/:date', getTransactionByDate);
router.put('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;
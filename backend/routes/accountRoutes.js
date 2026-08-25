const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

const {
    createAccount,
    getAccounts,
    getSingleAccount,
    updateAccount,
    deleteAccount
} = require('../controllers/accountController')

router.use(protect);

router.post('/', createAccount);
router.get('/', getAccounts);
router.get('/:id', getSingleAccount);
router.put('/:id', updateAccount);
router.delete('/:id', deleteAccount);

module.exports = router;
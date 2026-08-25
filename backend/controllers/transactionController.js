const pool = require('../config/db');

const createTransaction = async (req, res) => {
  const { account_id, category_id, type, amount, description, transaction_date, is_recurring } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO transactions (user_id, account_id, category_id, type, amount, description, transaction_date, is_recurring)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [req.userId, account_id, category_id, type, amount, description, transaction_date || new Date(), is_recurring]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const getTransactions = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM transactions WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const getTransactionByDate = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM transactions WHERE transaction_date = $1 AND user_id = $2 ORDER BY created_at DESC',
      [req.params.date, req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const updateTransaction = async (req, res) => {
  const { type, amount, description, transaction_date, is_recurring } = req.body;

  try {
    const result = await pool.query(
      `UPDATE transactions
       SET type = $1, amount = $2, description = $3, transaction_date = $4, is_recurring = $5
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [type, amount, description, transaction_date, is_recurring, req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const deleteTransaction = async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING *`,
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json({ message: 'Transaction deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { createTransaction, getTransactions, getTransactionByDate, updateTransaction, deleteTransaction };
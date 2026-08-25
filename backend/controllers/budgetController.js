const pool = require('../config/db');

const createBudget = async (req, res) => {
  const { category_id, amount_limit, period, start_date, end_date } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO budgets (user_id, category_id, amount_limit, period, start_date, end_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.userId, category_id, amount_limit, period, start_date, end_date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const getBudgets = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM budgets WHERE user_id = $1',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const updateBudget = async (req, res) => {
  const { category_id, amount_limit, period, start_date, end_date } = req.body;

  try {
    const result = await pool.query(
      `UPDATE budgets
       SET category_id = $1, amount_limit = $2, period = $3, start_date = $4, end_date = $5
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [category_id, amount_limit, period, start_date, end_date, req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const deleteBudget = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM budgets WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Budget not found' });
    }
    res.json({ message: 'Budget deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { createBudget, getBudgets, updateBudget, deleteBudget };
const pool = require('../config/db');

const createSavingsGoal = async (req, res) => {
  const { name, target_amount, current_amount, target_date } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO savings_goals (user_id, name, target_amount, current_amount, target_date)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [req.userId, name, target_amount, current_amount || 0, target_date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const getSavingsGoals = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM savings_goals WHERE user_id = $1',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const updateSavingsGoal = async (req, res) => {
  const { name, target_amount, current_amount, target_date } = req.body;

  try {
    const result = await pool.query(
      `UPDATE savings_goals
       SET name = $1, target_amount = $2, current_amount = $3, target_date = $4
       WHERE id = $5 AND user_id = $6
       RETURNING *`,
      [name, target_amount, current_amount, target_date, req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Savings goal not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const deleteSavingsGoal = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM savings_goals WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Savings goal not found' });
    }
    res.json({ message: 'Savings goal deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { createSavingsGoal, getSavingsGoals, updateSavingsGoal, deleteSavingsGoal };
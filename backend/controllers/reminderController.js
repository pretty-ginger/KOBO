const pool = require('../config/db');

const createReminder = async (req, res) => {
  const { type, message, frequency, next_trigger, is_active } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO reminders (user_id, type, message, frequency, next_trigger, is_active)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.userId, type, message, frequency, next_trigger, is_active !== undefined ? is_active : true]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const getReminders = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM reminders WHERE user_id = $1',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const updateReminder = async (req, res) => {
  const { type, message, frequency, next_trigger, is_active } = req.body;

  try {
    const result = await pool.query(
      `UPDATE reminders
       SET type = $1, message = $2, frequency = $3, next_trigger = $4, is_active = $5
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [type, message, frequency, next_trigger, is_active, req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const deleteReminder = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM reminders WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Reminder not found' });
    }
    res.json({ message: 'Reminder deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { createReminder, getReminders, updateReminder, deleteReminder };
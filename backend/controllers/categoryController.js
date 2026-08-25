const pool = require('../config/db');

const createCategory = async (req, res) => {
  const { name, type, icon, color } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO categories (user_id, name, type, icon, color)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [req.userId, name, type, icon, color]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const getCategories = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM categories WHERE user_id = $1 ORDER BY name`,
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const updateCategory = async (req, res) => {
  const { name, type, icon, color } = req.body;

  try {
    const result = await pool.query(
      `UPDATE categories
       SET name = $1, type = $2, icon = $3, color = $4
       WHERE id = $5 AND user_id = $6
       RETURNING *`,
      [name, type, icon, color, req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Category does not exist' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM categories WHERE id = $1 AND user_id = $2 RETURNING *',
      [req.params.id, req.userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Category does not exist' });
    }
    res.json({ message: 'Category deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { createCategory, getCategories, updateCategory, deleteCategory };
const pool = require('../config/db');

// Total income, total expense, net balance
const getSummary = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT type, COALESCE(SUM(amount), 0) AS total
       FROM transactions
       WHERE user_id = $1
       GROUP BY type`,
      [req.userId]
    );

    let income = 0, expense = 0;
    result.rows.forEach(row => {
      if (row.type === 'income') income = Number(row.total);
      if (row.type === 'expense') expense = Number(row.total);
    });

    res.json({ income, expense, net: income - expense });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// Expense/income breakdown by category (for pie/bar charts)
const getCategoryBreakdown = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.name AS category, c.color, t.type, COALESCE(SUM(t.amount), 0) AS total
       FROM transactions t
       JOIN categories c ON t.category_id = c.id
       WHERE t.user_id = $1
       GROUP BY c.name, c.color, t.type
       ORDER BY total DESC`,
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { getSummary, getCategoryBreakdown };
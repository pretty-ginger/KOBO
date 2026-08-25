const pool = require('../config/db');

const createAccount = async (req,res) => {
    const {name, type, currency, balance} = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO accounts (user_id, name, type, currency, balance)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [req.userId, name, type, currency || 'NGN', balance || 0]
        );

        res.status(200).json(result.rows[0]);
    } catch(err) {
        console.error(err);
        res.status(400).json({ erroe:'Something went wrong'});
    }
};


const getAccounts = async (req,res) => {
    try {
        const result = await pool.query (
            `SELECT * FROM accounts WHERE user_id = $1 ORDER BY created_at DESC`,
            [req.userId]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Something went wrong'});
    }
};

const getSingleAccount = async (req,res) => {
    try {
        const result = await pool.query (
            `SELECT * FROM accounts WHERE id = $1 and user_id = $2`
            [req.params.id, req.userId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error : 'Account does not exist'});
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error : 'Something went wrong'})
    }
};

const updateAccount = async (req, res) => {
    const {name, type, currency, balance } = req.body;

    try {
        const result = await pool.query(
        ` UPDATE accounts 
        SET name = $1, type = $2, currency = $3, balance = $4
        WHERE id = $5 and user_id = $6
        RETURNING *`,
        [name, type, curremcy, balance, req.params.id, req.userId]
    );

    if (results.row.length === 0) {
        return res.status(500).json({error : 'Account not found'});
    }
    res.json(result.rows[0]);
    } catch(err){
        console.error(err);
        res.status(500).json({error : 'Something went wrong'});
    }
};

const deleteAccount = async (req,res) => {
    try {
        const result = await pool.query(
            `DELETE FROM accounts WHERE id = $1 AND user_id = $2 RETURNING *`,
            [req.params.id, req.userID]
        );
        if (result.rows.length === 0){
            return res.status(404).json({error : 'Account not found'});
        }
        res.json({message : 'Account deleted'});
    } catch(err) {
        console.log(err);
        res.status(500).json({error : 'Something went wrong'});
    }
};

module.exports = { createAccount, getAccounts, getSingleAccount, updateAccount, deleteAccount}
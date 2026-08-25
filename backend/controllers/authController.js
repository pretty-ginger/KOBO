const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const signUp = async (req,res) => { 
    const {email, password, full_name, account_type} = req.body;

    try {
        const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rows.length > 0) {
            return res.status(400).json({error: "User already exists"});
        }
    

    const passwordHash = await bcrypt.hash(password, 20);

    const result = await pool.query(
        `INSERT INTO users (email, password_hash, full_name, account_type) 
        VALUES ($1, $2, $3, $4) 
        RETURNING id, email, full_name, account_type`,
        [email, passwordHash, full_name, account_type || `individual`]
    )

    const user = result.rows[0];

    const token = jwt.sign(
        {
            id: user.id,
        }, process.env.JWT_SECRET, {expiresIn: "7d"});
    
    res.status(201).json({user, token});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'Something went wrong'});
   }
};

const login = async (req,res) => {
    const {email, password} = req.body;

    try {
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
            return res.status(400).json({error: "User does not exist"});
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch){
            return res.status(400).json({error: 'Invalid email or password'});
        }

        const token = jwt.sign({id:user.id}, process.env.JWT_SECRET, {expiresIn: "7d"});

        res.json({
            user: {
                id: user.id,
                email: user.email,
                full_name: user.full_name,
                account_type: user.account_type}, token
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({error: 'Something went wrong'});
    }
};

module.exports = {signUp, login};
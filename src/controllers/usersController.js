const pool = require("../db");

exports.me = async (req,res)=>{
  const r = await pool.query("SELECT id,name,email,role FROM users WHERE id=$1",[req.user.id]);
  res.json(r.rows[0]);
};

exports.updateMe = async (req,res)=>{
  const r = await pool.query(
    "UPDATE users SET name=$1 WHERE id=$2 RETURNING id,name,email,role",
    [req.body.name,req.user.id]
  );
  res.json(r.rows[0]);
};

exports.list = async (req,res)=>{
  const r = await pool.query("SELECT id,name,email,role FROM users");
  res.json(r.rows);
};
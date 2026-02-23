const pool = require("../db");
const bcrypt = require("bcrypt");
const {v4:uuid} = require("uuid");
const {generateTokens} = require("../services/jwt");

exports.register = async (req,res)=>{
  try{
    const {name,email,password} = req.body;

    if(!name || !email || !password){
      return res.status(400).json({error:"Missing fields"});
    }

    const hash = await bcrypt.hash(password,10);

    const result = await pool.query(
      "INSERT INTO users(id,name,email,password_hash) VALUES($1,$2,$3,$4) RETURNING id,name,email,role",
      [uuid(),name,email,hash]
    );

    res.status(201).json(result.rows[0]);
  }catch(e){
    console.error(e);
    res.status(500).json({error:"Register failed"});
  }
};

exports.login = async (req,res)=>{
  const {email,password} = req.body;

  const r = await pool.query("SELECT * FROM users WHERE email=$1",[email]);
  const user = r.rows[0];
  if(!user) return res.status(401).json({error:"Invalid"});

  const ok = await bcrypt.compare(password,user.password_hash);
  if(!ok) return res.status(401).json({error:"Invalid"});

  res.json(generateTokens(user));
};

exports.refresh = (req,res)=>{
  const jwt = require("jsonwebtoken");
  try{
    const payload = jwt.verify(req.body.refreshToken,process.env.JWT_REFRESH_SECRET);
    const accessToken = jwt.sign({id:payload.id},process.env.JWT_SECRET,{expiresIn:"15m"});
    res.json({accessToken});
  }catch{
    res.status(401).json({error:"Invalid"});
  }
};
require("dotenv").config();
const express = require("express");
const rateLimit = require("express-rate-limit");

const app = express();

app.use(express.json()); // VERY IMPORTANT

app.get("/health",(req,res)=>res.json({status:"ok"}));

const limiter = rateLimit({windowMs:60000,max:10});
app.use("/api/auth",limiter);

app.use("/api/auth",require("./routes/auth"));
app.use("/api/users",require("./routes/users"));

app.listen(process.env.API_PORT||8080,()=>console.log("Server running"));
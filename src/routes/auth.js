const router = require("express").Router();
const c = require("../controllers/authController");

router.post("/register",c.register);
router.post("/login",c.login);
router.post("/refresh",c.refresh);

router.get("/google",(req,res)=>res.redirect("https://accounts.google.com"));
router.get("/github",(req,res)=>res.redirect("https://github.com/login/oauth/authorize"));
router.get("/google/callback",(req,res)=>res.json({mock:"oauth"}));

module.exports = router;
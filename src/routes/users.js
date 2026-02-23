const router = require("express").Router();
const auth = require("../middleware/auth");
const rbac = require("../middleware/rbac");
const c = require("../controllers/usersController");

router.get("/me",auth,c.me);
router.patch("/me",auth,c.updateMe);
router.get("/",auth,rbac("admin"),c.list);

module.exports = router;
const router = require("express").Router();
const ctrl = require("../controllers/categoryController");
const { isAuth } = require("../middleware/authMiddleware");

router.post("/", isAuth, ctrl.create);
router.get("/", isAuth, ctrl.getAll);

module.exports = router;
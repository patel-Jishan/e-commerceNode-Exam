const router = require("express").Router();
const ctrl = require("../controllers/productController");
const { isAuth } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

router.post("/", isAuth, isAdmin, ctrl.create);
router.get("/", isAuth, ctrl.getAll);
router.get("/my", isAuth, ctrl.myProducts);

module.exports = router;
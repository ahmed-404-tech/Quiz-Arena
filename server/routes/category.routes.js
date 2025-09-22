const { addCategory, getCategories, getCategoryById, deleteCategory } = require("../controllers/category.controller");
const router = require("express").Router();
const { adminMiddleware, authMiddleware } = require('../middlewares/auth.middleware');

const middlewares = [adminMiddleware, authMiddleware];

router.post("/", middlewares, addCategory);
router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.delete("/:id", middlewares, deleteCategory);

module.exports = router; 
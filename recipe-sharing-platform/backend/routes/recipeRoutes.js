const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  searchRecipes,
  filterRecipesByCategory,
  getMyRecipes,
} = require("../controllers/recipeController");

// specific routes need to come before /:id so they don't get swallowed by it
router.get("/all", getAllRecipes);
router.get("/search", searchRecipes);
router.get("/filter", filterRecipesByCategory);
router.get("/my-recipes", protect, getMyRecipes);

router.post("/create", protect, upload.single("image"), createRecipe);
router.get("/:id", getRecipeById);
router.put("/update/:id", protect, upload.single("image"), updateRecipe);
router.delete("/delete/:id", protect, deleteRecipe);

module.exports = router;

const Recipe = require("../models/Recipe");

// POST /api/recipes/create
const createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, steps, category } = req.body;

    if (!title || !description || !ingredients || !steps || !category) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const image = req.file ? `/uploads/${req.file.filename}` : "";

    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      steps,
      category,
      image,
      author: req.user.id, // comes from the auth middleware, not the frontend
    });

    res.status(201).json({ message: "Recipe created successfully", recipe });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong while creating the recipe" });
  }
};

// GET /api/recipes/all
const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find()
      .populate("author", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch recipes" });
  }
};

// GET /api/recipes/:id
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate("author", "name");

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.status(200).json(recipe);
  } catch (error) {
    res.status(500).json({ message: "Invalid recipe id" });
  }
};

// PUT /api/recipes/update/:id
const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    if (recipe.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not allowed to edit this recipe" });
    }

    const { title, description, ingredients, steps, category } = req.body;

    recipe.title = title || recipe.title;
    recipe.description = description || recipe.description;
    recipe.ingredients = ingredients || recipe.ingredients;
    recipe.steps = steps || recipe.steps;
    recipe.category = category || recipe.category;

    if (req.file) {
      recipe.image = `/uploads/${req.file.filename}`;
    }

    const updatedRecipe = await recipe.save();

    res.status(200).json({ message: "Recipe updated successfully", recipe: updatedRecipe });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong while updating the recipe" });
  }
};

// DELETE /api/recipes/delete/:id
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    if (recipe.author.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not allowed to delete this recipe" });
    }

    await recipe.deleteOne();

    res.status(200).json({ message: "Recipe deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong while deleting the recipe" });
  }
};

// GET /api/recipes/search?name=chicken
const searchRecipes = async (req, res) => {
  try {
    const { name } = req.query;

    const recipes = await Recipe.find({
      title: { $regex: name || "", $options: "i" }, // case-insensitive search
    }).populate("author", "name");

    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Search failed" });
  }
};

// GET /api/recipes/filter?category=Indian
const filterRecipesByCategory = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = category && category !== "All" ? { category } : {};
    const recipes = await Recipe.find(filter).populate("author", "name");

    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Filtering failed" });
  }
};

// GET /api/recipes/my-recipes (recipes created by the logged-in user)
const getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ author: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch your recipes" });
  }
};

module.exports = {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  searchRecipes,
  filterRecipesByCategory,
  getMyRecipes,
};

// backend/app.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import routes
const userRoutes = require("./routes/users");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/recipesDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* ==========================
   SCHEMAS & MODELS
========================== */

// Recipe schema
const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  ingredients: { type: [String], required: true },
  instructions: { type: String, required: true },
  time: { type: String, required: true }
});

const Recipe = mongoose.model("Recipe", recipeSchema);

/* ==========================
   ROUTES
========================== */

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// User routes (Firebase auth + Mongo user profile)
app.use(userRoutes);

/* ---- RECIPE ROUTES ---- */

// Create ONE recipe
app.post("/recipes", async (req, res) => {
  try {
    const { title, ingredients, instructions, time } = req.body;
    if (!title || !ingredients || !instructions || !time) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const recipe = new Recipe({ title, ingredients, instructions, time });
    await recipe.save();
    res.status(201).json(recipe);
  } catch (error) {
    console.error("❌ Create recipe error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Create MULTIPLE recipes (bulk insert)
app.post("/recipes/bulk", async (req, res) => {
  try {
    const recipes = req.body;
    if (!Array.isArray(recipes) || recipes.length === 0) {
      return res.status(400).json({ error: "Request body must be a non-empty array" });
    }
    const inserted = await Recipe.insertMany(recipes);
    res.status(201).json({ message: "Recipes inserted successfully", data: inserted });
  } catch (error) {
    console.error("❌ Bulk insert error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Read all recipes
app.get("/recipes", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (error) {
    console.error("❌ Get recipes error:", error);
    res.status(500).json({ error: error.message });
  }
});

// 🔍 Search recipes by ingredients
app.post("/recipes/search", async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: "Ingredients must be a non-empty array" });
    }

    // ✅ Synonym mapper
    const synonyms = {
      spaghetti: "pasta",
      macaroni: "pasta",
      chilli: "chili",
      aubergine: "eggplant",
      courgette: "zucchini",
    };

    // normalize ingredients
    const normalized = ingredients.map(i =>
      synonyms[i.toLowerCase().trim()] || i.toLowerCase().trim()
    );

    // build regex queries
    const regexQueries = normalized.map(ing => ({
      $or: [
        { ingredients: { $regex: ing, $options: "i" } },
        { title: { $regex: ing, $options: "i" } }
      ]
    }));

    // search for ANY ingredient match
    const recipes = await Recipe.find({ $or: regexQueries });

    if (recipes.length === 0) {
      return res.status(404).json({ error: "No recipes found for given ingredients" });
    }

    res.json(recipes);
  } catch (error) {
    console.error("❌ Search error:", error);
    res.status(500).json({ error: error.message });
  }
});

/* ==========================
   START SERVER
========================== */
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

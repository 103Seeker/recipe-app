// backend/recipes
const express = require("express");
const router = express.Router();
const connectDB = require("../db");

// CREATE recipe
router.post("/", async (req, res) => {
    try {
        const db = await connectDB();
        const result = await db.collection("recipes").insertOne(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ all recipes
router.get("/", async (req, res) => {
    try {
        const db = await connectDB();
        const recipes = await db.collection("recipes").find().toArray();
        res.json(recipes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

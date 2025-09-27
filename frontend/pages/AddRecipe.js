// frontend/pages/add-recipe.js
import React, { useState } from "react";
import { useRequireAuth } from "../utils/authHelpers";

export default function AddRecipe() {
  const { ready } = useRequireAuth();
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [time, setTime] = useState("");

  if (!ready) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newRecipe = {
      title,
      ingredients: ingredients.split(",").map((s) => s.trim()),
      instructions,
      time,
    };
    const res = await fetch("http://localhost:5000/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRecipe),
    });
    if (res.ok) {
      alert("✅ Recipe added successfully!");
      setTitle(""); setIngredients(""); setInstructions(""); setTime("");
    } else {
      alert("❌ Failed to add recipe");
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 600 }}>
      <h2 className="mb-3">Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        {/* inputs identical to your current component */}
      </form>
    </div>
  );
}

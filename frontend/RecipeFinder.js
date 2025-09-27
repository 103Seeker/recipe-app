import React, { useState } from "react";
import axios from "axios";

function RecipeFinder() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const findRecipes = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/get-recipe", {
        ingredients: ingredients
      });

      setRecipes(response.data.recipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      alert("Failed to fetch recipes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recipe Finder</h1>
      <input
        type="text"
        placeholder="Enter ingredients (comma separated)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        style={{ padding: "8px", width: "300px" }}
      />
      <button onClick={findRecipes} style={{ padding: "8px 16px", marginLeft: "8px" }}>
        Find Recipe
      </button>

      {loading && <p>Loading...</p>}

      <div style={{ marginTop: "20px" }}>
        {recipes.map((recipe, index) => (
          <div key={index} style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
            <h2>{recipe.title}</h2>
            <h4>Ingredients:</h4>
            <ul>
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
            <h4>Instructions:</h4>
            <ol>
              {recipe.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeFinder;

import React, { useEffect, useState } from "react";

function ViewRecipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data))
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Recipes</h2>
      {recipes.length === 0 ? (
        <p>No recipes yet. Add one!</p>
      ) : (
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe._id} style={{ marginBottom: "15px" }}>
              <h3>{recipe.title}</h3>
              <p><strong>Ingredients:</strong> {recipe.ingredients.join(", ")}</p>
              <p><strong>Instructions:</strong> {recipe.instructions}</p>
              <p><strong>Time:</strong> {recipe.time}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ViewRecipes;

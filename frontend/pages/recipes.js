import { useEffect, useState } from "react";
import RecipeCard from "../components/ui/RecipeCard";
import SuggestedRecipes from "../components/ui/SuggestedRecipes";

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const ingredients = JSON.parse(localStorage.getItem("ingredients")) || [];

    fetch("http://localhost:5000/recipes/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("No recipes found");
        return res.json();
      })
      .then((data) => setRecipes(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen bg-brand-pale p-6">
      <h1 className="text-3xl font-bold text-brand mb-6 text-center">
        Recipes
      </h1>

      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {recipes.map((recipe, idx) => (
          <RecipeCard key={idx} recipe={recipe} />
        ))}
      </div>

      <SuggestedRecipes />
    </div>
  );
}

import { useState } from "react";
import { useRouter } from "next/router";

export default function IngredientForm() {
  const [ingredients, setIngredients] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/recipes/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients: ingredients.split(",").map((i) => i.trim()),
        }),
      });

      if (!res.ok) throw new Error("Failed to fetch recipes");

      const data = await res.json();

      // ✅ redirect to /recipes with data encoded in query
      router.push({
        pathname: "/recipes",
        query: { data: JSON.stringify(data) },
      });

      setError("");
    } catch (err) {
      console.error("❌ Fetch error:", err);
      setError("Error fetching recipes. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        placeholder="Enter ingredients..."
      />
      <button type="submit">Search</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
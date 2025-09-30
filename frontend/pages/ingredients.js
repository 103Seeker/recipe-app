import { useState } from "react";
import { useRouter } from "next/router";
import Button from "../components/ui/Button";

export default function IngredientsPage() {
  const [ingredients, setIngredients] = useState([]);
  const [input, setInput] = useState("");
  const router = useRouter();

  const addIngredient = () => {
    if (input.trim() && !ingredients.includes(input.trim())) {
      setIngredients([...ingredients, input.trim()]);
      setInput("");
    }
  };

  const searchRecipes = () => {
    localStorage.setItem("ingredients", JSON.stringify(ingredients));
    router.push("/recipes");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-pale">
      <main className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-brand mb-6 text-center">
          Enter Your Ingredients
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-xl border border-gray-200 p-3 bg-brand-pale focus:outline-none"
            placeholder="e.g. tomatoes, pasta"
          />
          <Button onClick={addIngredient} className="bg-brand text-white">
            Add
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {ingredients.map((ing, idx) => (
            <span
              key={idx}
              className="bg-brand-light text-sm px-3 py-1 rounded-full"
            >
              {ing}
            </span>
          ))}
        </div>

        <Button
          onClick={searchRecipes}
          className="w-full bg-brand text-white hover:brightness-95"
        >
          Search Recipes
        </Button>
      </main>
    </div>
  );
}

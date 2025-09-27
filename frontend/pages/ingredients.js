// frontend/pages/ingredients.js
import { useState } from "react";
import { useRouter } from "next/router";

export default function IngredientsPage() {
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
          ingredients: ingredients
            .split(",")
            .map((i) => i.trim())
            .filter(Boolean),
        }),
      });

      if (!res.ok) throw new Error("Failed to fetch recipes");

      const data = await res.json();
      router.push({
        pathname: "/recipes",
        query: { data: JSON.stringify(data) },
      });
      setError("");
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Error fetching recipes. Please try again.");
    }
  };

  return (
    <div className="w-screen h-screen flex bg-white overflow-hidden">
      {/* LEFT PANEL */}
      <div className="w-1/2 flex flex-col">
        {/* Rectangle5 with "Add Ingredients" text */}
        {/* Rectangle5 with "Add Ingredients" text */}
<div className="relative w-full">
  <img
    src="/assets/Rectangle5.svg"
    alt="Rectangle5"
    className="w-full h-40 object-cover"
  />
  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                   text-white font-bold text-2xl text-center">
    Add Ingredients
  </span>
</div>


        {/* Rectangle6 (illustration) */}
        <div className="w-full">
          <img
            src="/assets/Rectangle6.svg"
            alt="Ingredients Illustration"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-1/2 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center gap-6"
        >
          {/* Input Box */}
          <div className="relative w-[320px] h-[360px] bg-[#FFC04D] rounded-2xl shadow-md">
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Write here....."
              className="absolute inset-0 w-full h-full bg-transparent p-4 text-lg text-gray-800 resize-none outline-none rounded-2xl placeholder-gray-600"
            />
          </div>

          {/* Search Button */}
          <button type="submit" className="relative inline-block">
            <img
              src="/assets/Rectangle8.svg"
              alt="Search"
              // className="w-[120px] h-[45px]"
            />
            <span className="absolute inset-0 flex items-center justify-center text-white font-semibold">
              Search
            </span>
          </button>

          {error && <p className="text-red-500">{error}</p>}
        </form>
      </div>
    </div>
  );
}

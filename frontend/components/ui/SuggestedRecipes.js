export default function SuggestedRecipes() {
  const suggestions = ["Pasta", "Salad", "Soup", "Sandwich"];

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold text-brand mb-3">Suggested Recipes</h3>
      <div className="flex gap-2 flex-wrap">
        {suggestions.map((s, idx) => (
          <span
            key={idx}
            className="bg-brand-light text-sm px-3 py-1 rounded-full"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

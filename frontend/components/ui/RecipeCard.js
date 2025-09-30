export default function RecipeCard({ recipe }) {
    return (
      <div className="bg-white rounded-xl shadow-md p-4">
        <h2 className="text-lg font-semibold text-brand mb-2">{recipe.title}</h2>
        <p className="text-sm text-gray-600 mb-2">
          Ingredients: {recipe.ingredients.join(", ")}
        </p>
        <p className="text-sm text-gray-500">⏱ {recipe.time}</p>
      </div>
    );
  }
  
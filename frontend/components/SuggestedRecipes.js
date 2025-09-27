// frontend/components/SuggestedRecipes.js
export default function SuggestedRecipes({ recipes = [] }) {
  return (
    <div className="col-md-6">
      <h4>Suggested Recipes</h4>
      {recipes.length > 0 ? (
        recipes.map((recipe, index) => (
          <div className="card mb-3" key={index}>
            <div className="card-body">
              <h5>{recipe.title}</h5>
              <strong>Ingredients:</strong>
              <ul>
                {(recipe.ingredients || []).map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
              <strong>Instructions:</strong>
              {Array.isArray(recipe.instructions) ? (
                <ol>{recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}</ol>
              ) : (
                <p>{recipe.instructions}</p>
              )}
            </div>
          </div>
        ))
      ) : (
        <p className="text-muted">No recipes yet. Submit ingredients to generate!</p>
      )}
    </div>
  );
}

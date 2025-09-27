import { useRouter } from "next/router";
import SuggestedRecipes from "../components/SuggestedRecipes";

export default function RecipesPage() {
  const router = useRouter();
  const { data } = router.query;

  let recipes = [];
  try {
    recipes = data ? JSON.parse(data) : [];
  } catch (err) {
    console.error("Invalid recipe data", err);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Suggested Recipes</h2>
      <SuggestedRecipes recipes={recipes} />
    </div>
  );
}

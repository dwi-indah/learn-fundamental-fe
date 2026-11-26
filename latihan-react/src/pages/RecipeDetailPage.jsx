import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import useRecipes from "../features/recipes/hooks/useRecipes";

function RecipeDetail() {
    const { recipeId } = useParams();
    const navigate = useNavigate();
    const recipes = useRecipes();
    const recipe = recipes.find((recipe) => String(recipe.id) === recipeId);

    return (
        <>
            <Header />
            <div className="recipe-wrap">
            {recipe ? (
                    <div className="recipe-detail">
                        <h1>{recipe.name}</h1>
                        <p>{recipe.servings} servings</p>
                        <p>Category: {recipe.category}</p>
                    </div>
                ) : (
                    <p>Recipe not found.</p>
                )}
                <button onClick={() => navigate("/")}>Back to Home</button>
                <button onClick={() => navigate("/recipes")}>Back to Recipes</button>
            </div>
        </>
    )
};

export default RecipeDetail;
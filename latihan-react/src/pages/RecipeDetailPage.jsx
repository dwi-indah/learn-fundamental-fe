import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import useRecipes from "../features/recipes/hooks/useRecipes";
import RecipeCardLayout from "../features/recipes/components/RecipeCardLayout";
import Accordion from "../components/Accordion";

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
                    <RecipeCardLayout className="recipe-card"
                        header={<h1>{recipe.name}</h1>}
                    >
                        
                        <p>{recipe.servings} servings</p>
                        <p>Category: {recipe.category}</p>
                        <Accordion>
                        {Array.isArray(recipe.ingredients) && (
                            <Accordion.Item>
                                <Accordion.Trigger value="ingredients">
                                    Ingredients
                                </Accordion.Trigger>

                                <Accordion.Content value="ingredients">
                                    <ul>
                                        {recipe.ingredients.map((ingredient, index) => 
                                            <li key={index}>{ingredient}</li>
                                        )}
                                    </ul>
                                </Accordion.Content>
                            </Accordion.Item>
                        )}
                        {Array.isArray(recipe.instructions) && (
                            <Accordion.Item>
                                <Accordion.Trigger value="instructions">
                                    Instructions
                                </Accordion.Trigger>

                                <Accordion.Content value="instructions">
                                    <ol>
                                        {recipe.instructions.map((instruction, index) => 
                                            <li key={index}>{instruction}</li>
                                        )}
                                    </ol>
                                </Accordion.Content>
                            </Accordion.Item>
                        )}
                        </Accordion>
                    </RecipeCardLayout>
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
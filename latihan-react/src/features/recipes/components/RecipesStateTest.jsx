import useRecipes from "../hooks/useRecipes";

function RecipesStateTest() {
    const recipes = useRecipes();

    console.log("RecipesStateTest rendered");

    return (
        <p>Total recipes: {recipes.length}</p>
    );
}

export default RecipesStateTest;
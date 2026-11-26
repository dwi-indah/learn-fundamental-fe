import { memo } from "react";
import useRecipesActions from "../hooks/useRecipesActions";

const ActionsOnlyTest = memo(function ActionsOnlyTest() {
    const { addRecipe } = useRecipesActions();

    console.log("ActionsOnlyTest rendered");

    return (
        <button
            onClick={() => addRecipe({
                id: Date.now(),
                name: "Test Recipe",
                servings: 2,
                category: "Soup"
            })}
        >
            Add Test Recipe
        </button>
    );
});

export default ActionsOnlyTest;
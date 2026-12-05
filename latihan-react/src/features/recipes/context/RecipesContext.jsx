import { createContext, useCallback, useMemo } from "react";
import useLocalStorage from "../../../hooks/useLocalStorage";

const defaultRecipes = [
    {
        id: 1,
        name: "Chicken Soup",
        servings: 2,
        category: "Soup",
        ingredients: [
            "Chicken",
            "Carrot",
            "Onion"
        ],
        instructions: [
            "Boil water",
            "Add chicken and vegetables"
        ]
    },
    { id: 2, name: "Vegetable Salad", servings: 2, category: "Salad" },
    { id: 3, name: "Tofu Soup", servings: 4, category: "Soup" },
    { id: 4, name: "Fried Rice", servings: 3, category: "Rice" },
    { id: 5, name: "Beef Stew", servings: 5, category: "Soup" },
];

export const RecipesStateContext = createContext(null);
export const RecipesActionsContext = createContext(null);

export function RecipesProvider({ children }) {
    const [recipes, setRecipes] = useLocalStorage("recipes", defaultRecipes);

    const addRecipe = useCallback((newRecipe) => {
        setRecipes((prevRecipes) => [
            ...prevRecipes,
            {
                ...newRecipe,
                name: typeof newRecipe.name === "string" ? newRecipe.name : String(newRecipe.name || ""),
                servings: Number(newRecipe.servings) || 1,
                category: String(newRecipe.category || "Uncategorized"),
            },
        ]);
    }, [setRecipes]);

    const updateRecipe = useCallback((recipeId, newServings) => {
        setRecipes((prevRecipes) =>
            prevRecipes.map((recipe) =>
                recipe.id === recipeId ? { ...recipe, servings: newServings } : recipe
            )
        );
    }, [setRecipes]);

    const deleteRecipe = useCallback((recipeId) => {
        setRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== recipeId));
    }, [setRecipes]);

    const actions = useMemo(() => ({
        addRecipe,
        updateRecipe,
        deleteRecipe,
    }), [addRecipe, updateRecipe, deleteRecipe]);

    return (
        <RecipesActionsContext.Provider value={actions}>
            <RecipesStateContext.Provider value={recipes}>
                {children}
            </RecipesStateContext.Provider>
        </RecipesActionsContext.Provider>

    );
}

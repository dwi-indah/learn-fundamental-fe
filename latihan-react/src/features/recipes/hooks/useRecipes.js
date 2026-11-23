import { useCallback } from 'react';
import useLocalStorage from '../../../hooks/useLocalStorage';

function useRecipes(initialRecipes = []) {
    const [recipes, setRecipes] = useLocalStorage('recipes', initialRecipes);

    const addRecipe = useCallback((newRecipe) => {
        setRecipes((prevRecipes) => [
            ...prevRecipes,
            {
                ...newRecipe,
                name: typeof newRecipe.name === 'string' ? newRecipe.name : String(newRecipe.name || ""),
                servings: Number(newRecipe.servings) || 1,
                category: String(newRecipe.category || "Uncategorized"),
            },
        ]);
    }, []);

    const updateRecipe = useCallback((recipeId, newServings) => {
        setRecipes((prevRecipes) =>
            prevRecipes.map((recipe) =>
                recipe.id === recipeId ? { ...recipe, servings: newServings } : recipe
            )
        );
    }, []);

    const deleteRecipe = useCallback((recipeId) => {
        setRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== recipeId));
    }, []);

    return {
        recipes,
        addRecipe,
        updateRecipe,
        deleteRecipe,
    };
}

export default useRecipes;

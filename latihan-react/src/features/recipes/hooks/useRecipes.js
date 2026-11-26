import { useContext } from 'react';
import { RecipesStateContext } from '../context/RecipesContext';

function useRecipes() {
    const context = useContext(RecipesStateContext);

    if (!context) {
        throw new Error("useRecipes must be used within RecipesProvider");
    }

    return context;
}

export default useRecipes;

import { useContext } from 'react';
import { RecipesActionsContext } from '../context/RecipesContext';

function useRecipesActions() {
    const context = useContext(RecipesActionsContext);

    if (!context) {
        throw new Error("useRecipesActions must be used within RecipesProvider");
    }

    return context;
}

export default useRecipesActions;

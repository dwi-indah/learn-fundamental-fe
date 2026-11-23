import { createContext, useCallback, useMemo } from "react";
import useLocalStorage from '../hooks/useLocalStorage.js';

export const FavoritesContext = createContext(null);

export function FavoritesProvider({children}) {
    const [favoriteIds, setFavoriteIds] = useLocalStorage("favoriteIds", []);

    const addFavorite = useCallback((recipeId) => {
        setFavoriteIds((prevIds) => {
            const alreadyFavorite = prevIds.includes(recipeId);

            if(alreadyFavorite) {
                return prevIds;
            }

            return [...prevIds, recipeId]
        });
    }, [])

    const removeFavorite = useCallback((recipeId) => {
        setFavoriteIds((prevIds) => prevIds.filter((id) => id !== recipeId))
    }, [])

    const isFavorite = useCallback((recipeId) => {
        return favoriteIds.includes(recipeId);
    }, [favoriteIds])
    const contextValue = useMemo(() => ({
                favoriteIds,
                addFavorite,
                removeFavorite,
                isFavorite
                }), [favoriteIds, addFavorite, removeFavorite, isFavorite]);
            

    return (
        <FavoritesContext.Provider 
            value={contextValue}
            >

            {children}
            
        </FavoritesContext.Provider>
    )
}
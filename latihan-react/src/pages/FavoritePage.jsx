import { useContext } from "react";
import Header from "../components/Header";
import RecipeCard from "../features/recipes/components/RecipeCard";
import { FavoritesContext } from "../context/FavoritesContext";
import useRecipes from "../features/recipes/hooks/useRecipes";

function Favorites() {
    const { favoriteIds } = useContext(FavoritesContext);
    const recipes = useRecipes();
    const favoriteRecipes = recipes.filter((recipe) => favoriteIds.includes(recipe.id));
    return(
        <>
        <Header />
        <main>
            {favoriteRecipes.length > 0 ? 
            <div className="favorite-list">
                {favoriteRecipes.map((recipe) => (
                    <RecipeCard 
                        key={recipe.id}
                        id={recipe.id}
                        name={recipe.name}
                        servings={recipe.servings}
                        description={recipe.description}
                    />
                ))}
            </div> : 
            <div>
                <p>No favorites yet!</p>
            </div>}
        </main>
        </>
    )
};

export default Favorites;
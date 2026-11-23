import { useContext, memo } from "react";
import { FavoritesContext } from "../../../context/FavoritesContext";
import { Link } from "react-router-dom";

const RecipeCard = memo(function RecipeCard({ id, name, servings, description, isVegetarian, onUpdateRecipe, onDeleteRecipe }) {
  const { isFavorite, addFavorite, removeFavorite } = useContext(FavoritesContext);

  const checkIfFavorite = isFavorite(id);

  const handleFavoriteToggle = () => {
    if(checkIfFavorite) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  }

  return(
    <article className="recipe-card" id={id}>
      <Link to={`/recipes/${id}`}> 
        <h2>{name}</h2>
      </Link>
        {onUpdateRecipe && (
          <div>
            <button onClick={() => onUpdateRecipe(id, Math.max(1, servings - 1))}>-</button>
            {servings} servings 
            <button onClick={() => onUpdateRecipe(id, servings + 1)}>+</button>
          </div>
        )}
      <button onClick={handleFavoriteToggle}>
        {checkIfFavorite ? "Remove from Favorites" : "Add to Favorites"}
      </button>
      <span>status: { checkIfFavorite ? "Favorite" : "Not Favorite" }</span>
      {onDeleteRecipe && (
        <button onClick={() => onDeleteRecipe(id)}>Delete Recipe</button>
      )}
    </article>
  )
});

export default RecipeCard;
import EmptyState from '../components/EmptyState';
import RecipeCard from '../components/RecipeCard';

function RecipeList({ recipes, onUpdateRecipe, onDeleteRecipe }) {

    return(
        <div>
            <section className="recipe-list">
                {recipes.length > 0 ? (
                    recipes.map((recipe) => (
                    <RecipeCard 
                        key={recipe.id}
                        id={recipe.id}
                        name={recipe.name}
                        servings={recipe.servings}
                        description={recipe.description}
                        isVegetarian={recipe.isVegetarian}
                        onUpdateRecipe={onUpdateRecipe}
                        onDeleteRecipe={onDeleteRecipe}
                    />
                    ))
                ) : (
                    <EmptyState title="No recipes found" description="Explore more recipe or add new recipes." />
                )}
                </section>
        </div>
    )
}

export default RecipeList;
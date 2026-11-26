import { useState, useMemo } from 'react';
import Header from "../../../components/Header";
import RecipeForm from "../components/RecipeForm";
import RecipeList from "../components/RecipeList";
import useRecipes from '../hooks/useRecipes.js';
import useRecipesActions from '../hooks/useRecipesActions.js';

function Recipes() {
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const recipes = useRecipes();
    const { addRecipe, updateRecipe, deleteRecipe } = useRecipesActions();

    const filteredRecipes = useMemo(() => {
        return recipes.filter((recipe) => {
            const matchesName = recipe.name.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = category === "All" || recipe.category === category;
            return matchesName && matchesCategory;
        });
    }, [recipes, search, category]);

    return (
        <>
            <Header />
            <main>
                <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search recipes..." />

                <section className='filter-list'>
                    <button onClick={() => setCategory("All")}>All</button>
                    <button onClick={() => setCategory("Soup")}>Soup</button>
                    <button onClick={() => setCategory("Salad")}>Salad</button>
                    <button onClick={() => setCategory("Rice")}>Rice</button>
                </section>

                <RecipeForm onAddRecipe={addRecipe} />

                <RecipeList
                    recipes={filteredRecipes}
                    onUpdateRecipe={updateRecipe}
                    onDeleteRecipe={deleteRecipe}
                />
                
            </main>
        </>
    );
}

export default Recipes;
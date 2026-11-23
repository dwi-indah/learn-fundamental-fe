import { useState, useMemo } from 'react';
import Header from "../../../components/Header";
import RecipeForm from "../components/RecipeForm";
import RecipeList from "../components/RecipeList";
import useRecipes from '../hooks/useRecipes.js';


const defaultRecipes = [
    { id: 1, name: "Chicken Soup", servings: 2, category: "Soup" },
    { id: 2, name: "Vegetable Salad", servings: 2, category: "Salad" },
    { id: 3, name: "Tofu Soup", servings: 4, category: "Soup" },
    { id: 4, name: "Fried Rice", servings: 3, category: "Rice" },
    { id: 5, name: "Beef Stew", servings: 5, category: "Soup" },
];

function Recipes() {
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const {
        recipes,
        addRecipe,
        updateRecipe,
        deleteRecipe
    } = useRecipes(defaultRecipes);

    const filteredRecipes = useMemo(() => {
        return recipes.filter((recipe) => {
        const matchesName = recipe.name.toLowerCase().includes(search.toLowerCase());

        const matchesCategory = category === "All" || recipe.category === category;

        return matchesName && matchesCategory;
        });
    }, [recipes, search, category]);

    return(
        <>
            <Header />
            <main>
                <input type="text" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search recipes..." />

                <section className='filter-list'>
                    <button onClick={()=> setCategory("All")}>All</button>
                    <button onClick={()=> setCategory("Soup")}>Soup</button>
                    <button onClick={()=> setCategory("Salad")}>Salad</button>
                    <button onClick={()=> setCategory("Rice")}>Rice</button>
                </section>

                <RecipeForm onAddRecipe={addRecipe} />

                <RecipeList 
                    recipes={filteredRecipes} 
                    onUpdateRecipe={updateRecipe}
                    onDeleteRecipe={deleteRecipe}
                />

            </main>
        </>
    )
};

export default Recipes;
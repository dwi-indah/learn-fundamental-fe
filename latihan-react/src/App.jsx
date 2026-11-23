import './App.css';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { Routes, Route } from "react-router-dom";
import Home from './pages/HomePage.jsx';
import Recipes from './features/recipes/pages/RecipePage.jsx';
import Favorites from './pages/FavoritePage.jsx';
import RecipeDetail from './pages/RecipeDetailPage.jsx';
import NotFound from './pages/NotFoundPage.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';

const defaultRecipes = [
    { id: 1, name: "Chicken Soup", servings: 2, category: "Soup" },
    { id: 2, name: "Vegetable Salad", servings: 2, category: "Salad" },
    { id: 3, name: "Tofu Soup", servings: 4, category: "Soup" },
    { id: 4, name: "Fried Rice", servings: 3, category: "Rice" },
    { id: 5, name: "Beef Stew", servings: 5, category: "Soup" },
];

function App() {
  const [recipes, setRecipes] = useLocalStorage("recipes", defaultRecipes);

  return (
    <FavoritesProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes recipes={recipes} setRecipes={setRecipes} />} />
        <Route path="/recipes/:recipeId" element={<RecipeDetail recipes={recipes}/>} />
        <Route path="/favorites" element={<Favorites recipes={recipes} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </FavoritesProvider>
  )
}

export default App;

import './App.css';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { RecipesProvider } from './features/recipes/context/RecipesContext.jsx';
import { Routes, Route } from "react-router-dom";
import Home from './pages/HomePage.jsx';
import Recipes from './features/recipes/pages/RecipePage.jsx';
import Favorites from './pages/FavoritePage.jsx';
import RecipeDetail from './pages/RecipeDetailPage.jsx';
import NotFound from './pages/NotFoundPage.jsx';

function App() {
  return (
    <RecipesProvider>
      <FavoritesProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:recipeId" element={<RecipeDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </FavoritesProvider>
    </RecipesProvider>
  )
}

export default App;

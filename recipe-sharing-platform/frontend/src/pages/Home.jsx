import { useEffect, useState } from "react";
import api from "../services/api";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";

const categories = ["All", "Indian", "Italian", "Chinese", "Dessert", "Fast Food", "Healthy", "Breakfast", "Dinner"];

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      setError("");

      let res;
      if (searchTerm.trim()) {
        res = await api.get(`/recipes/search?name=${searchTerm}`);
      } else if (activeCategory !== "All") {
        res = await api.get(`/recipes/filter?category=${activeCategory}`);
      } else {
        res = await api.get("/recipes/all");
      }

      setRecipes(res.data);
    } catch (err) {
      setError("Could not load recipes. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchRecipes();
    }, 300); // small debounce so we don't fire a request on every keystroke

    return () => clearTimeout(delayDebounce);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, activeCategory]);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Discover Recipes You'll Love</h1>
        <p>Browse, cook, and share recipes from home cooks like you.</p>
      </section>

      <div className="filters-bar">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />

        <div className="category-list">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => {
                setSearchTerm("");
                setActiveCategory(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="status-text">Loading recipes...</p>}
      {error && <p className="status-text error">{error}</p>}

      {!loading && !error && recipes.length === 0 && (
        <div className="empty-state">
          <p>No recipes matched your search.</p>
          <p>Try another recipe name or category.</p>
        </div>
      )}

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Home;

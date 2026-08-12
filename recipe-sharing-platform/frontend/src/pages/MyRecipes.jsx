import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const SERVER_URL = API_BASE.replace(/\/api\/?$/, "");

function MyRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getImageUrl = (image) => {
    if (!image) {
      return "https://via.placeholder.com/400x250?text=No+Recipe+Image";
    }

    // External image URL
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    // Local backend image
    if (image.startsWith("/")) {
      return `${SERVER_URL}${image}`;
    }

    return `${SERVER_URL}/${image}`;
  };

  const getCurrentUserId = () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      return user?._id || user?.id || user?.userId || null;
    } catch (error) {
      return null;
    }
  };

  useEffect(() => {
    const fetchMyRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
          setError("Please login to view your recipes.");
          setLoading(false);
          return;
        }

        const response = await axios.get(`${API_BASE}/recipes/all`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const allRecipes = Array.isArray(response.data)
          ? response.data
          : response.data.recipes || [];

        const currentUserId = getCurrentUserId();

        // Show only recipes belonging to the logged-in user
        const userRecipes = allRecipes.filter((recipe) => {
          const authorId =
            recipe.author?._id ||
            recipe.author?.id ||
            recipe.author;

          return (
            currentUserId &&
            authorId &&
            String(authorId) === String(currentUserId)
          );
        });

        setRecipes(userRecipes);
      } catch (err) {
        console.error("Failed to load my recipes:", err);

        setError(
          err.response?.data?.message ||
            "Could not load your recipes. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyRecipes();
  }, []);

  const handleDelete = async (recipeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_BASE}/recipes/delete/${recipeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRecipes((currentRecipes) =>
        currentRecipes.filter(
          (recipe) => recipe._id !== recipeId
        )
      );

      alert("Recipe deleted successfully.");
    } catch (err) {
      console.error("Failed to delete recipe:", err);

      alert(
        err.response?.data?.message ||
          "Could not delete the recipe."
      );
    }
  };

  const handleImageError = (event) => {
    event.currentTarget.src =
      "https://via.placeholder.com/400x250?text=Image+Not+Available";
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-message">
          Loading your recipes...
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>My Recipes</h1>
          <p>Manage the recipes you have shared with RecipeHub.</p>
        </div>

        <Link to="/add-recipe" className="btn btn-primary">
          + Add Recipe
        </Link>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {!error && recipes.length === 0 && (
        <div className="empty-state">
          <h2>No recipes yet</h2>

          <p>
            You haven't shared any recipes yet. Start by
            adding your first recipe.
          </p>

          <Link
            to="/add-recipe"
            className="btn btn-primary"
          >
            Add Your First Recipe
          </Link>
        </div>
      )}

      {recipes.length > 0 && (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <div className="recipe-card" key={recipe._id}>
              <img
                src={getImageUrl(recipe.image)}
                alt={recipe.title}
                className="recipe-card-image"
                onError={handleImageError}
              />

              <div className="recipe-card-body">
                <span className="recipe-category">
                  {recipe.category || "Other"}
                </span>

                <h3>{recipe.title}</h3>

                <p className="recipe-description">
                  {recipe.description
                    ? recipe.description.length > 100
                      ? `${recipe.description.substring(
                          0,
                          100
                        )}...`
                      : recipe.description
                    : "No description available."}
                </p>

                <div className="recipe-card-actions">
                  <Link
                    to={`/recipes/${recipe._id}`}
                    className="btn btn-outline"
                  >
                    View
                  </Link>

                  <Link
                    to={`/recipes/edit/${recipe._id}`}
                    className="btn btn-secondary"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleDelete(recipe._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRecipes;
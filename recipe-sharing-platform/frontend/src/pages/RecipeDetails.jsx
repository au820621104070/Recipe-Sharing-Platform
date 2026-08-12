import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const SERVER_URL = API_BASE.replace(/\/api\/?$/, "");

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getImageUrl = (image) => {
    if (!image) {
      return "https://via.placeholder.com/800x500?text=No+Recipe+Image";
    }

    // External image
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    // Local image stored in backend/uploads
    if (image.startsWith("/")) {
      return `${SERVER_URL}${image}`;
    }

    return `${SERVER_URL}/${image}`;
  };

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`${API_BASE}/recipes/${id}`);

        // Handles either a direct recipe object or { recipe: ... }
        const recipeData = response.data.recipe || response.data;

        setRecipe(recipeData);
      } catch (err) {
        console.error("Failed to load recipe:", err);

        setError(
          err.response?.data?.message ||
            "Could not load the recipe. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleImageError = (event) => {
    event.currentTarget.src =
      "https://via.placeholder.com/800x500?text=Image+Not+Available";
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-message">Loading recipe...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="error-message">{error}</div>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="page-container">
        <div className="empty-message">Recipe not found.</div>

        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container recipe-details-page">
      <Link to="/" className="back-link">
        ← Back to Recipes
      </Link>

      <div className="recipe-details-card">
        <img
          src={getImageUrl(recipe.image)}
          alt={recipe.title}
          className="recipe-details-image"
          onError={handleImageError}
        />

        <div className="recipe-details-content">
          <span className="recipe-category">
            {recipe.category || "Other"}
          </span>

          <h1>{recipe.title}</h1>

          <div className="recipe-meta">
            <span>
              👤 By {recipe.author?.name || "RecipeHub User"}
            </span>

            {recipe.createdAt && (
              <span>
                📅{" "}
                {new Date(recipe.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>

          <section className="recipe-section">
            <h2>Description</h2>
            <p>{recipe.description}</p>
          </section>

          <section className="recipe-section">
            <h2>Ingredients</h2>

            {Array.isArray(recipe.ingredients) ? (
              <ul className="ingredients-list">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            ) : (
              <p>{recipe.ingredients}</p>
            )}
          </section>

          <section className="recipe-section">
            <h2>Preparation Steps</h2>

            {Array.isArray(recipe.steps) ? (
              <ol className="steps-list">
                {recipe.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            ) : (
              <p>{recipe.steps}</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
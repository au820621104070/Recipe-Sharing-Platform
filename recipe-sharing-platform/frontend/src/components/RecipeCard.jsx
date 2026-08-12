import { Link } from "react-router-dom";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const SERVER_URL = API_BASE.replace(/\/api\/?$/, "");

function RecipeCard({ recipe }) {
  const getImageUrl = (image) => {
    if (!image) {
      return "https://via.placeholder.com/600x400?text=No+Image";
    }

    // If the image is from Unsplash or another external website,
    // use the URL directly.
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    // If the image was uploaded to our backend,
    // use the backend URL.
    if (image.startsWith("/")) {
      return `${SERVER_URL}${image}`;
    }

    return `${SERVER_URL}/${image}`;
  };

  const imageUrl = getImageUrl(recipe.image);

  return (
    <div className="recipe-card">
      <img
        src={imageUrl}
        alt={recipe.title}
        className="recipe-card-image"
        onError={(event) => {
          event.currentTarget.src =
            "https://via.placeholder.com/600x400?text=Image+Not+Available";
        }}
      />

      <div className="recipe-card-body">
        <span className="recipe-category">
          {recipe.category || "Other"}
        </span>

        <h3>{recipe.title}</h3>

        <p className="recipe-description">
          {recipe.description
            ? `${recipe.description.slice(0, 80)}...`
            : "No description available."}
        </p>

        <p className="recipe-author">
          By {recipe.author?.name || "Unknown"}
        </p>

        <Link
          to={`/recipes/${recipe._id}`}
          className="btn btn-outline"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
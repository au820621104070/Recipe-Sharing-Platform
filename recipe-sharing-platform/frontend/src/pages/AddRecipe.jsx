import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const categories = ["Indian", "Italian", "Chinese", "Dessert", "Fast Food", "Healthy", "Breakfast", "Dinner"];

function AddRecipe() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: "",
    steps: "",
    category: categories[0],
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (image) {
        data.append("image", image);
      }

      await api.post("/recipes/create", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/my-recipes");
    } catch (err) {
      setError(err.response?.data?.message || "Could not publish recipe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Add a New Recipe</h2>

        {error && <p className="form-error">{error}</p>}

        <label>Recipe Title</label>
        <input type="text" name="title" required value={formData.title} onChange={handleChange} />

        <label>Description</label>
        <textarea name="description" required rows="2" value={formData.description} onChange={handleChange} />

        <label>Ingredients</label>
        <textarea
          name="ingredients"
          required
          rows="4"
          placeholder="One ingredient per line"
          value={formData.ingredients}
          onChange={handleChange}
        />

        <label>Preparation Steps</label>
        <textarea
          name="steps"
          required
          rows="5"
          placeholder="One step per line"
          value={formData.steps}
          onChange={handleChange}
        />

        <label>Category</label>
        <select name="category" value={formData.category} onChange={handleChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label>Recipe Image</label>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImage(e.target.files[0])} />

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Publishing recipe..." : "Publish Recipe"}
        </button>
      </form>
    </div>
  );
}

export default AddRecipe;

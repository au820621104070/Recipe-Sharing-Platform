import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const categories = ["Indian", "Italian", "Chinese", "Dessert", "Fast Food", "Healthy", "Breakfast", "Dinner"];

function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: "",
    steps: "",
    category: categories[0],
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await api.get(`/recipes/${id}`);
        const recipe = res.data;
        setFormData({
          title: recipe.title,
          description: recipe.description,
          ingredients: recipe.ingredients,
          steps: recipe.steps,
          category: recipe.category,
        });
      } catch (err) {
        setError("Could not load this recipe.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSaving(true);

      const data = new FormData();
      Object.keys(formData).forEach((key) => data.append(key, formData[key]));
      if (image) {
        data.append("image", image);
      }

      await api.put(`/recipes/update/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate(`/recipes/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update recipe.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="status-text">Loading recipe...</p>;

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Edit Recipe</h2>

        {error && <p className="form-error">{error}</p>}

        <label>Recipe Title</label>
        <input type="text" name="title" required value={formData.title} onChange={handleChange} />

        <label>Description</label>
        <textarea name="description" required rows="2" value={formData.description} onChange={handleChange} />

        <label>Ingredients</label>
        <textarea name="ingredients" required rows="4" value={formData.ingredients} onChange={handleChange} />

        <label>Preparation Steps</label>
        <textarea name="steps" required rows="5" value={formData.steps} onChange={handleChange} />

        <label>Category</label>
        <select name="category" value={formData.category} onChange={handleChange}>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label>Recipe Image (leave empty to keep current image)</label>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImage(e.target.files[0])} />

        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving changes..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;

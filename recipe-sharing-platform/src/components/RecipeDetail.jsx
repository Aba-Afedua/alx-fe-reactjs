// RecipeDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import recipesData from "../data.json"; // adjust path if needed

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setLoading(true);
      setError(null);

      // Normalize structure: supports either array or { recipes: [...] }
      const data = Array.isArray(recipesData)
        ? recipesData
        : recipesData.recipes ?? [];

      // Find recipe by id (id from params is a string → compare properly)
      const found = data.find((r) => String(r.id) === String(id));

      if (!found) {
        throw new Error("Recipe not found");
      }

      setRecipe(found);
    } catch (err) {
      console.error("Error loading recipe:", err);
      setError("Failed to load recipe.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) return <p className="text-center text-gray-600">Loading recipe...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  const placeholder =
    "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'%3E%3Crect fill='%23e5e7eb' width='600' height='400'/%3E%3Ctext fill='%23737479' font-family='Arial,Helvetica,sans-serif' font-size='20' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle'%3EImage unavailable%3C/text%3E%3C/svg%3E";

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">← Back</Link>
      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>
      <img
        src={recipe.image || placeholder}
        alt={recipe.title}
        className="w-full h-64 object-cover rounded-lg mb-6"
        onError={(e) => {
          if (e.currentTarget.src !== placeholder) e.currentTarget.src = placeholder;
        }}
      />

      <div className="bg-gray-50 p-6 rounded-lg shadow mb-6">
        <h2 className="text-2xl font-semibold mb-3">Ingredients</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          {recipe.ingredients?.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-3">Instructions</h2>
        <ol className="list-decimal pl-6 space-y-3 text-gray-700">
          {recipe.instructions?.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeDetail;
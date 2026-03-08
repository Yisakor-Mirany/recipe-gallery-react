import React from "react";

const recipes = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    ingredients: ["Pasta", "Eggs", "Cheese", "Bacon"],
    image:
      "https://images.unsplash.com/photo-1588013273468-315fd88ea34c"
  },
  {
    id: 2,
    title: "Chicken Salad",
    ingredients: ["Chicken", "Lettuce", "Tomatoes", "Dressing"],
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
  },
  {
    id: 3,
    title: "Pancakes",
    ingredients: ["Flour", "Milk", "Eggs", "Maple Syrup"],
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445"
  },
  {
    id: 4,
    title: "Avocado Toast",
    ingredients: ["Bread", "Avocado", "Salt", "Olive Oil"],
    image:
      "https://images.unsplash.com/photo-1603048719539-9ecb1f8c5f4d"
  }
];

function RecipeGallery() {
  return (
    <div className="gallery">
      {recipes.map((recipe) => (
        <div className="card" key={recipe.id}>
          <img src={recipe.image} alt={recipe.title} />
          <h2>{recipe.title}</h2>

          <h4>Ingredients:</h4>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default RecipeGallery;
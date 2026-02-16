const recipes = [
  { id: 1, title: "Spaghetti Aglio e Olio", time: 20, difficulty: "easy", description: "Simple Italian pasta with garlic and olive oil.", category: "pasta" },
  { id: 2, title: "Chicken Stir Fry", time: 25, difficulty: "easy", description: "Quick chicken stir fry with vegetables.", category: "dinner" },
  { id: 3, title: "Beef Wellington", time: 90, difficulty: "hard", description: "Beef wrapped in puff pastry.", category: "gourmet" },
  { id: 4, title: "Vegetable Curry", time: 45, difficulty: "medium", description: "Flavorful vegetable curry.", category: "curry" },
  { id: 5, title: "Caesar Salad", time: 15, difficulty: "easy", description: "Crisp lettuce with Caesar dressing.", category: "salad" },
  { id: 6, title: "Ramen from Scratch", time: 120, difficulty: "hard", description: "Authentic homemade ramen.", category: "soup" },
  { id: 7, title: "Grilled Salmon", time: 35, difficulty: "medium", description: "Grilled salmon with lemon butter.", category: "seafood" },
  { id: 8, title: "Chocolate Soufflé", time: 70, difficulty: "hard", description: "Light and airy chocolate dessert.", category: "dessert" }
];

const recipeContainer = document.querySelector("#recipe-container");

const createRecipeCard = (recipe) => {
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

const renderRecipes = (recipeArray) => {
  const recipeHTML = recipeArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
};

renderRecipes(recipes);

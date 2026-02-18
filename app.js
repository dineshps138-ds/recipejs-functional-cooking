const recipes = [
  { id: 1, title: "Spaghetti Aglio e Olio", time: 20, difficulty: "easy", description: "Simple Italian pasta with garlic and olive oil.", category: "pasta", ingredients: ["spaghetti", "garlic", "olive oil", "parsley"] },
  { id: 2, title: "Chicken Stir Fry", time: 25, difficulty: "easy", description: "Quick chicken stir fry with vegetables.", category: "dinner", ingredients: ["chicken", "broccoli", "soy sauce", "ginger"] },
  { id: 3, title: "Beef Wellington", time: 90, difficulty: "hard", description: "Beef wrapped in puff pastry.", category: "gourmet", ingredients: ["beef", "mushrooms", "pâté", "puff pastry"] },
  { id: 4, title: "Vegetable Curry", time: 45, difficulty: "medium", description: "Flavorful vegetable curry.", category: "curry", ingredients: ["coconut milk", "vegetables", "curry paste", "rice"] },
  { id: 5, title: "Caesar Salad", time: 15, difficulty: "easy", description: "Crisp lettuce with Caesar dressing.", category: "salad", ingredients: ["romaine lettuce", "parmesan", "croutons", "caesar dressing"] },
  { id: 6, title: "Ramen from Scratch", time: 120, difficulty: "hard", description: "Authentic homemade ramen.", category: "soup", ingredients: ["noodles", "broth", "eggs", "pork"] },
  { id: 7, title: "Grilled Salmon", time: 35, difficulty: "medium", description: "Grilled salmon with lemon butter.", category: "seafood", ingredients: ["salmon", "lemon", "butter", "dill"] },
  { id: 8, title: "Chocolate Soufflé", time: 70, difficulty: "hard", description: "Light and airy chocolate dessert.", category: "dessert", ingredients: ["chocolate", "eggs", "butter", "sugar"] }
];

const recipeContainer = document.querySelector("#recipe-container");
const searchInput = document.querySelector("#search-input");
const clearSearchBtn = document.querySelector("#clear-search-btn");
const recipeCounter = document.querySelector(".recipe-counter");

const createRecipeCard = (recipe) => {
  const isFavorited = favorites.includes(recipe.id);
  return `
    <div class="recipe-card" data-id="${recipe.id}">
      <div class="recipe-card-header">
        <h3>${recipe.title}</h3>
        <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" data-recipe-id="${recipe.id}" aria-label="Toggle favorite">
          ${isFavorited ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
      </div>
      <p>${recipe.description}</p>
      <p><small>Ingredients: ${recipe.ingredients.join(", ")}</small></p>
    </div>
  `;
};

const renderRecipes = (recipeArray) => {
  const recipeHTML = recipeArray
    .map(recipe => createRecipeCard(recipe))
    .join("");

  recipeContainer.innerHTML = recipeHTML;
  
  // Attach favorite button listeners
  const favoriteButtons = recipeContainer.querySelectorAll(".favorite-btn");
  favoriteButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const recipeId = parseInt(btn.getAttribute("data-recipe-id"), 10);
      toggleFavorite(recipeId);
    });
  });
};

// --- State ---
let currentFilter = 'all';
let currentSort = 'none';
let searchQuery = '';
let debounceTimer = null;
let favorites = JSON.parse(localStorage.getItem('recipeFavorites')) || [];

// --- Pure filter functions ---
const filterByDifficulty = (recipesArr, difficulty) => {
  return recipesArr.filter(r => r.difficulty === difficulty);
};

const filterByTime = (recipesArr, maxTime) => {
  return recipesArr.filter(r => r.time <= maxTime);
};

const searchRecipes = (recipesArr, query) => {
  if (!query.trim()) return recipesArr;
  
  const lowerQuery = query.toLowerCase().trim();
  return recipesArr.filter(recipe => {
    const titleMatch = recipe.title.toLowerCase().includes(lowerQuery);
    const ingredientMatch = recipe.ingredients.some(ingredient =>
      ingredient.toLowerCase().includes(lowerQuery)
    );
    const descriptionMatch = recipe.description.toLowerCase().includes(lowerQuery);
    
    return titleMatch || ingredientMatch || descriptionMatch;
  });
};

const filterByFavorites = (recipesArr) => {
  return recipesArr.filter(recipe => favorites.includes(recipe.id));
};

const applyFilter = (recipesArr, filterType) => {
  switch (filterType) {
    case 'easy':
    case 'medium':
    case 'hard':
      return filterByDifficulty(recipesArr, filterType);
    case 'quick':
      return filterByTime(recipesArr, 30);
    case 'favorites':
      return filterByFavorites(recipesArr);
    case 'all':
    default:
      return recipesArr.slice();
  }
};

// --- Pure sort functions (use spread before sort) ---
const sortByName = (recipesArr) => {
  return [...recipesArr].sort((a, b) => a.title.localeCompare(b.title));
};

const sortByTime = (recipesArr) => {
  return [...recipesArr].sort((a, b) => a.time - b.time);
};

const applySort = (recipesArr, sortType) => {
  switch (sortType) {
    case 'name':
      return sortByName(recipesArr);
    case 'time':
      return sortByTime(recipesArr);
    case 'none':
    default:
      return recipesArr.slice();
  }
};

// Central update function: applies search, filter, then sort, then renders
const updateDisplay = () => {
  let filtered = recipes.slice();
  filtered = searchRecipes(filtered, searchQuery);
  filtered = applyFilter(filtered, currentFilter);
  const sorted = applySort(filtered, currentSort);
  renderRecipes(sorted);
  updateRecipeCounter(sorted.length);
};

const updateRecipeCounter = (visibleCount) => {
  recipeCounter.textContent = `Showing ${visibleCount} of ${recipes.length} recipes`;
};

// --- Debounce utility ---
const debounce = (func, wait) => {
  return function executedFunction(...args) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => func(...args), wait);
  };
};

// --- Favorites management (localStorage) ---
const toggleFavorite = (recipeId) => {
  const index = favorites.indexOf(recipeId);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(recipeId);
  }
  localStorage.setItem('recipeFavorites', JSON.stringify(favorites));
  updateDisplay();
};

// --- Event handlers ---
const handleSearch = debounce(() => {
  updateDisplay();
}, 300);

const handleClearSearch = () => {
  searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.style.display = 'none';
  updateDisplay();
};

const handleSearchInput = (e) => {
  searchQuery = e.target.value;
  
  // Show/hide clear button
  if (searchQuery.trim()) {
    clearSearchBtn.style.display = 'flex';
  } else {
    clearSearchBtn.style.display = 'none';
  }
  
  handleSearch();
};
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const sortButtons = document.querySelectorAll('.sort-btn');

  // Filter button listeners
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter');
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateDisplay();
    });
  });

  // Sort button listeners
  sortButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSort = btn.getAttribute('data-sort');
      sortButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateDisplay();
    });
  });

  // Search input listener
  searchInput.addEventListener('input', handleSearchInput);

  // Clear search button listener
  clearSearchBtn.addEventListener('click', handleClearSearch);

  // Initial render
  updateDisplay();
});

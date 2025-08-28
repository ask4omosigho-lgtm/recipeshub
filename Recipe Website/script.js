// A simple data structure for our recipes
// This is where you can add all 100+ recipes
const recipes = [
    {
        id: 1,
        name: "Scrambled Eggs",
        category: "breakfast",
        servings: 2,
        image: "https://images.unsplash.com/photo-1594950346083-0570a27376c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDR8fHNjcmFtYmxlZCUyMGVnZ3N8ZW58MHx8fHwxNjk5NTI0MTQ1fDA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Eggs", quantity: 4, unit: "" },
            { name: "Milk or Cream", quantity: 2, unit: "tbsp" },
            { name: "Butter", quantity: 1, unit: "tbsp" }
        ],
        instructions: [
            "Whisk eggs and milk in a bowl.",
            "Melt butter in a pan over medium heat.",
            "Pour in egg mixture and cook, stirring occasionally, until soft curds form.",
            "Remove from heat and serve immediately."
        ],
        youtubeLink: "https://www.youtube.com/embed/Pj15X72m9qM",
        rating: 4.5,
        isFavorite: false
    },
    {
        id: 2,
        name: "Pancakes",
        category: "breakfast",
        servings: 4,
        image: "https://images.unsplash.com/photo-1528207776540-c5513d2e6840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fHBhbmNha2VzfGVufDB8fHx8MTY5OTUyNDE0NXww&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "All-purpose flour", quantity: 1.5, unit: "cups" },
            { name: "Baking powder", quantity: 3.5, unit: "tsp" },
            { name: "Salt", quantity: 1, unit: "tsp" },
            { name: "Sugar", quantity: 1, unit: "tbsp" },
            { name: "Milk", quantity: 1.25, unit: "cups" },
            { name: "Egg", quantity: 1, unit: "" },
            { name: "Butter, melted", quantity: 3, unit: "tbsp" }
        ],
        instructions: [
            "In a large bowl, whisk together dry ingredients.",
            "In a separate bowl, mix wet ingredients.",
            "Pour wet ingredients into dry and mix until just combined.",
            "Cook on a lightly oiled pan over medium-high heat until bubbles form, then flip and cook until golden brown."
        ],
        youtubeLink: "https://www.youtube.com/embed/5U7zB1q826c",
        rating: 4.8,
        isFavorite: false
    },
    {
        id: 3,
        name: "Chicken Caesar Salad",
        category: "lunch",
        servings: 1,
        image: "https://images.unsplash.com/photo-1512149021820-d4469e38f972?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fGNob2NvbGF0ZSUyMGNoaXBhbmlzcyUyMGNvbnRyb2xfQ0ExX2V4YW1wbGV8ZW58MHx8fHwxNjk5NTI0MTQ1fDA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Romaine lettuce", quantity: 1, unit: "head" },
            { name: "Grilled chicken breast", quantity: 1, unit: "filet" },
            { name: "Croutons", quantity: 1, unit: "cup" },
            { name: "Parmesan cheese", quantity: 0.5, unit: "cup" },
            { name: "Caesar dressing", quantity: 0.25, unit: "cup" }
        ],
        instructions: [
            "Wash and chop lettuce.",
            "Slice cooked chicken breast.",
            "Toss lettuce with dressing, then top with chicken, croutons, and parmesan."
        ],
        youtubeLink: "https://www.youtube.com/embed/3e2oD7g4D_o",
        rating: 4.2,
        isFavorite: false
    },
    {
        id: 4,
        name: "Tomato Soup",
        category: "lunch",
        servings: 4,
        image: "https://images.unsplash.com/photo-1547592160-c651e443851b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fHRvbWF0byUyMHNvdXB8ZW58MHx8fHwxNjk5NTI0MTQ1fDA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Tomatoes", quantity: 2, unit: "lbs" },
            { name: "Onion", quantity: 1, unit: "medium" },
            { name: "Garlic", quantity: 2, unit: "cloves" },
            { name: "Vegetable broth", quantity: 4, unit: "cups" }
        ],
        instructions: [
            "Chop onions and garlic, and saute in a large pot.",
            "Add chopped tomatoes and cook for 10 minutes.",
            "Pour in broth, bring to a boil, then reduce heat and simmer for 20 minutes.",
            "Blend until smooth and season to taste."
        ],
        youtubeLink: "https://www.youtube.com/embed/Y07pWw9_tD0",
        rating: 4.0,
        isFavorite: false
    },
    {
        id: 5,
        name: "Spaghetti and Meatballs",
        category: "dinner",
        servings: 4,
        image: "https://images.unsplash.com/photo-1614777555437-0ed386348d42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDR8fHNwYWdoZXR0aSUyMGFuZCUyMG1lYXRiYWxsc3xlbnwwfHx8fDE2OTk1MjQxNDV8MA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Ground beef", quantity: 1, unit: "lb" },
            { name: "Spaghetti", quantity: 1, unit: "lb" },
            { name: "Tomato sauce", quantity: 1, unit: "jar" },
            { name: "Breadcrumbs", quantity: 0.5, unit: "cup" },
            { name: "Egg", quantity: 1, unit: "" }
        ],
        instructions: [
            "Combine ground beef, egg, and breadcrumbs to form meatballs.",
            "Brown meatballs in a pan.",
            "Add tomato sauce and simmer for 20 minutes.",
            "Cook spaghetti according to package directions and serve with meatballs."
        ],
        youtubeLink: "https://www.youtube.com/embed/6i30U6mC5yI",
        rating: 4.9,
        isFavorite: false
    },
    {
        id: 6,
        name: "Roasted Chicken",
        category: "dinner",
        servings: 6,
        image: "https://images.unsplash.com/photo-1603894565709-6617a944a17d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDF8fHJvYXN0ZWQlMjBjaGlja2VufGVufDB8fHx8MTY5OTUyNDE0NXww&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Whole chicken", quantity: 1, unit: "" },
            { name: "Potatoes", quantity: 2, unit: "lbs" },
            { name: "Carrots", quantity: 1, unit: "lb" },
            { name: "Onion", quantity: 1, unit: "large" },
            { name: "Olive oil", quantity: 0.25, unit: "cup" },
            { name: "Rosemary", quantity: 2, unit: "sprigs" }
        ],
        instructions: [
            "Preheat oven to 400°F (200°C).",
            "Chop vegetables and place in a large roasting pan.",
            "Rub chicken with olive oil, salt, pepper, and rosemary.",
            "Place chicken in the pan with vegetables and roast for 1.5 hours, or until cooked through."
        ],
        youtubeLink: "https://www.youtube.com/embed/g886j7781b4",
        rating: 4.7,
        isFavorite: false
    },
    {
        id: 7,
        name: "Avocado Toast",
        category: "breakfast",
        servings: 1,
        image: "https://images.unsplash.com/photo-1546549040-0255c27f6e62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDR8fGF2b2NhZG8lMjB0b2FzdHxlbnwwfHx8fDE2OTk1MjQxNDV8MA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Bread", quantity: 1, unit: "slice" },
            { name: "Avocado", quantity: 1, unit: "half" },
            { name: "Lemon juice", quantity: 1, unit: "tsp" },
            { name: "Red pepper flakes", quantity: 0.5, unit: "tsp" }
        ],
        instructions: [
            "Toast the bread to your liking.",
            "Mash the avocado with a fork and mix with lemon juice and salt.",
            "Spread avocado mixture on toast and top with red pepper flakes."
        ],
        youtubeLink: "https://www.youtube.com/embed/7V2tQn08c5c",
        rating: 4.6,
        isFavorite: false
    },
    {
        id: 8,
        name: "Tacos",
        category: "dinner",
        servings: 4,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0429a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fHRhY29zfGVufDB8fHx8MTY5OTUyNDE0NXww&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Ground beef", quantity: 1, unit: "lb" },
            { name: "Taco shells or tortillas", quantity: 12, unit: "" },
            { name: "Taco seasoning", quantity: 1, unit: "packet" },
            { name: "Shredded cheese", quantity: 1, unit: "cup" },
            { name: "Lettuce, chopped", quantity: 1, unit: "cup" },
            { name: "Tomatoes, diced", quantity: 0.5, unit: "cup" }
        ],
        instructions: [
            "Brown ground beef and drain excess fat.",
            "Stir in taco seasoning and water, simmer for 5 minutes.",
            "Warm taco shells.",
            "Fill shells with meat and desired toppings."
        ],
        youtubeLink: "https://www.youtube.com/embed/5F2oD_1r-xI",
        rating: 4.8,
        isFavorite: false
    },
    {
        id: 9,
        name: "Grilled Cheese Sandwich",
        category: "lunch",
        servings: 1,
        image: "https://images.unsplash.com/photo-1571217688432-8e310344d2d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fGdyZWFzZWQlMjBjaGVlc2UlMjBzYW5kd2ljaHxlbnwwfHx8fDE2OTk1MjQxNDV8MA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Bread", quantity: 2, unit: "slices" },
            { name: "Cheddar cheese", quantity: 2, unit: "slices" },
            { name: "Butter", quantity: 1, unit: "tbsp" }
        ],
        instructions: [
            "Butter one side of each bread slice.",
            "Place one slice butter-side down in a pan over medium heat.",
            "Top with cheese, then the second slice of bread, butter-side up.",
            "Cook until golden brown on both sides and cheese is melted."
        ],
        youtubeLink: "https://www.youtube.com/embed/Jc6zXvY-4eM",
        rating: 4.3,
        isFavorite: false
    },
    {
        id: 10,
        name: "Roasted Salmon",
        category: "dinner",
        servings: 2,
        image: "https://images.unsplash.com/photo-1599380061439-d04b611e0e8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fHJvYXN0ZWQlMjBzYWxtb258ZW58MHx8fHwxNjk5NTI0MTQ1fDA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Salmon fillets", quantity: 2, unit: "" },
            { name: "Olive oil", quantity: 1, unit: "tbsp" },
            { name: "Lemon", quantity: 0.5, unit: "" },
            { name: "Garlic powder", quantity: 0.5, unit: "tsp" },
            { name: "Asparagus", quantity: 1, unit: "bunch" }
        ],
        instructions: [
            "Preheat oven to 400°F (200°C).",
            "Place salmon and asparagus on a baking sheet.",
            "Drizzle with olive oil, sprinkle with garlic powder, salt, and pepper.",
            "Roast for 12-15 minutes or until salmon is cooked through.",
            "Serve with a squeeze of fresh lemon."
        ],
        youtubeLink: "https://www.youtube.com/embed/c-nC4gX01e4",
        rating: 4.7,
        isFavorite: false
    },
    {
        id: 11,
        name: "Smoothie Bowl",
        category: "breakfast",
        servings: 1,
        image: "https://images.unsplash.com/photo-1533552084534-7a3b3a6d47d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDN8fHNtb290aGllJTIwYm93bHxlbnwwfHx8fDE2OTk1MjQxNDV8MA&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Frozen bananas", quantity: 1, unit: "" },
            { name: "Mixed berries, frozen", quantity: 0.5, unit: "cup" },
            { name: "Spinach", quantity: 1, unit: "handful" },
            { name: "Almond milk", quantity: 0.25, unit: "cup" },
            { name: "Granola", quantity: 0.25, unit: "cup" }
        ],
        instructions: [
            "Blend frozen bananas, berries, spinach, and almond milk until thick and smooth.",
            "Pour into a bowl.",
            "Top with granola and fresh fruit."
        ],
        youtubeLink: "https://www.youtube.com/embed/C289sO9cWqM",
        rating: 4.5,
        isFavorite: false
    },
    {
        id: 12,
        name: "Quesadillas",
        category: "lunch",
        servings: 2,
        image: "https://images.unsplash.com/photo-1617409440608-2c49b0687f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wzODczNHwwfDF8c2VhcmNofDJ8fHF1ZXNhZGlsbGFzfGVufDB8fHx8MTY5OTUyNDE0NXww&ixlib=rb-4.0.3&q=80&w=1080",
        ingredients: [
            { name: "Flour tortillas", quantity: 2, unit: "" },
            { name: "Shredded cheese", quantity: 1, unit: "cup" },
            { name: "Cooked chicken or beans", quantity: 0.5, unit: "cup" }
        ],
        instructions: [
            "Place a tortilla in a heated pan.",
            "Sprinkle cheese and toppings on one half.",
            "Fold the other half over and cook until golden brown on both sides."
        ],
        youtubeLink: "https://www.youtube.com/embed/qFmJtqHw030",
        rating: 4.4,
        isFavorite: false
    }
];

// Get HTML elements we'll be working with
const recipesContainer = document.getElementById('recipes-container');
const modal = document.getElementById('recipe-modal');
const closeBtn = document.querySelector('.close-btn');
const searchInput = document.getElementById('recipe-search');
const searchBtn = document.getElementById('search-btn');
const categoryButtons = document.querySelectorAll('.recipe-categories button');
const favoritesBtn = document.getElementById('favorites-btn');

// --- Main Functions ---

function displayRecipes(recipesToShow) {
    recipesContainer.innerHTML = ''; // Clear previous recipes
    if (recipesToShow.length === 0) {
        recipesContainer.innerHTML = '<p>No recipes found. Try a different search term.</p>';
        return;
    }
    recipesToShow.forEach(recipe => {
        const card = createRecipeCard(recipe);
        recipesContainer.appendChild(card);
    });
}

function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.classList.add('recipe-card');
    card.dataset.id = recipe.id;

    const starRating = '<div class="rating">' +
        '★'.repeat(Math.floor(recipe.rating)) +
        (recipe.rating % 1 !== 0 ? '½' : '') +
        '☆'.repeat(5 - Math.ceil(recipe.rating)) +
        '</div>';

    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <div class="card-content">
            <h3>${recipe.name}</h3>
            ${starRating}
            <button class="favorite-btn ${recipe.isFavorite ? 'active' : ''}" data-id="${recipe.id}">
                <i class="fas fa-heart"></i>
            </button>
        </div>
    `;

    card.addEventListener('click', (e) => {
        if (!e.target.closest('.favorite-btn')) {
            showRecipeDetails(recipe);
        }
    });

    return card;
}

function showRecipeDetails(recipe) {
    const modalDetails = document.getElementById('modal-details');
    modalDetails.innerHTML = '';

    const ingredientsHtml = recipe.ingredients.map(ing => `<li>${ing.quantity} ${ing.unit} ${ing.name}</li>`).join('');
    const shoppingListButton = `<button class="shopping-list-btn" onclick="generateShoppingList(${recipe.id})">Add to Shopping List</button>`;

    const instructionsHtml = recipe.instructions.map((step, index) => `
        <li class="instruction-step">${step} <button class="timer-btn" data-step="${index}" data-timer="5">Start Timer</button></li>
    `).join('');

    modalDetails.innerHTML = `
        <h2>${recipe.name}</h2>
        <div class="recipe-info">
            <p>Servings: <span id="servings-count">${recipe.servings}</span></p>
            <button class="servings-btn" onclick="adjustServings(${recipe.id}, 1)">+</button>
            <button class="servings-btn" onclick="adjustServings(${recipe.id}, -1)">-</button>
        </div>
        
        <h3>Ingredients</h3>
        <ul id="ingredients-list">${ingredientsHtml}</ul>
        ${shoppingListButton}

        <h3>Instructions</h3>
        <ol>${instructionsHtml}</ol>
        
        <h3>Watch a video tutorial</h3>
        <div class="video-container">
            <iframe width="100%" height="315" src="${recipe.youtubeLink}" frameborder="0" allowfullscreen></iframe>
        </div>
    `;

    modal.style.display = 'block';

    document.querySelectorAll('.timer-btn').forEach(button => {
        button.addEventListener('click', startTimer);
    });
}

function adjustServings(recipeId, change) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    const newServings = Math.max(1, recipe.servings + change);
    const ratio = newServings / recipe.servings;
    
    const ingredientsList = document.getElementById('ingredients-list');
    if (!ingredientsList) return;

    recipe.ingredients.forEach((ing, index) => {
        const newQuantity = ing.quantity * ratio;
        const liElement = ingredientsList.children[index];
        if (liElement) {
            // Use toFixed(2) to show up to two decimal places
            liElement.innerHTML = `${newQuantity.toFixed(2)} ${ing.unit} ${ing.name}`;
        }
    });

    document.getElementById('servings-count').textContent = newServings;
    recipe.servings = newServings;
}

// --- Event Handlers ---

closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
};

searchBtn.addEventListener('click', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredRecipes = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm) ||
        recipe.ingredients.some(ing => ing.name.toLowerCase().includes(searchTerm))
    );
    displayRecipes(filteredRecipes);
});

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        document.querySelector('.recipe-categories .active').classList.remove('active');
        button.classList.add('active');

        const category = button.dataset.category;
        const filteredRecipes = category === 'all' ? recipes : recipes.filter(r => r.category === category);
        displayRecipes(filteredRecipes);
    });
});

document.addEventListener('click', (e) => {
    if (e.target.closest('.favorite-btn')) {
        const btn = e.target.closest('.favorite-btn');
        const recipeId = parseInt(btn.dataset.id);
        const recipe = recipes.find(r => r.id === recipeId);
        if (recipe) {
            recipe.isFavorite = !recipe.isFavorite;
            btn.classList.toggle('active', recipe.isFavorite);
        }
    }
});

favoritesBtn.addEventListener('click', () => {
    document.querySelector('.recipe-categories .active').classList.remove('active');
    favoritesBtn.classList.add('active');
    
    const favoriteRecipes = recipes.filter(r => r.isFavorite);
    displayRecipes(favoriteRecipes);
});

// --- Bonus Features Functions ---

const activeTimers = {}; // Store timers to prevent multiple timers for one step

function startTimer(event) {
    const button = event.target;
    const step = button.dataset.step;
    const recipeId = parseInt(button.closest('.modal-content').querySelector('button[onclick^="adjustServings"]').onclick.toString().match(/\((\d+)/)[1]);
    const timerId = `${recipeId}-${step}`;

    if (activeTimers[timerId]) {
        clearInterval(activeTimers[timerId]);
        delete activeTimers[timerId];
        button.textContent = "Timer Stopped";
        return; // Stop the timer if it's already running
    }

    let remainingTime = parseInt(button.dataset.timer) * 60;
    const originalText = button.textContent;

    const timerInterval = setInterval(() => {
        const minutes = Math.floor(remainingTime / 60);
        const seconds = remainingTime % 60;
        button.textContent = `Time Left: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        remainingTime--;

        if (remainingTime < 0) {
            clearInterval(timerInterval);
            delete activeTimers[timerId];
            button.textContent = "Time's Up!";
            alert(`Timer for step ${parseInt(step) + 1} is complete!`);
        }
    }, 1000);

    activeTimers[timerId] = timerInterval;
}


const shoppingList = new Set();

function generateShoppingList(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (recipe) {
        recipe.ingredients.forEach(ing => {
            shoppingList.add(`${ing.quantity} ${ing.unit} ${ing.name}`);
        });
        alert('Shopping list updated! Check the console for the full list.');
        console.log('--- Your Shopping List ---');
        shoppingList.forEach(item => console.log(item));
        console.log('---------------------------');
    }
}

// Initial display of all recipes
displayRecipes(recipes);
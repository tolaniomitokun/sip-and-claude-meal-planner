// Sip & Claude: AI Meal Planner
// Supports both mock data (default) and live Claude API

// ─── State ───────────────────────────────────────────────────────────
let useMockData = true;
let currentRecipes = [];
let weekPlan = {};

// ─── Mock Recipe Database ────────────────────────────────────────────
const MOCK_RECIPES = [
    {
        id: 1,
        name: "Honey Garlic Chicken Stir Fry",
        emoji: "\ud83c\udf5c",
        description: "Crispy chicken thighs in a sticky honey-garlic glaze with fresh broccoli and fluffy rice.",
        time: "25 min",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Asian",
        dietary: [],
        matchIngredients: ["chicken", "rice", "broccoli", "soy sauce", "garlic", "ginger", "honey"],
        ingredients: [
            "1.5 lbs chicken thighs, cubed",
            "3 cups broccoli florets",
            "3 cloves garlic, minced",
            "1 tbsp fresh ginger, grated",
            "3 tbsp soy sauce",
            "2 tbsp honey",
            "1 tbsp rice vinegar",
            "1 tsp sesame oil",
            "1 tbsp cornstarch + 2 tbsp water",
            "2 cups cooked jasmine rice",
            "Sesame seeds for garnish",
            "2 tbsp vegetable oil"
        ],
        instructions: [
            "Mix soy sauce, honey, rice vinegar, and sesame oil in a small bowl to make the sauce.",
            "Heat vegetable oil in a large wok or skillet over high heat until shimmering.",
            "Season chicken with salt and pepper, then sear in the hot pan for 5-6 minutes until golden on all sides. Remove and set aside.",
            "In the same pan, stir-fry broccoli for 2-3 minutes until bright green and slightly tender.",
            "Add garlic and ginger, cook for 30 seconds until fragrant.",
            "Return chicken to the pan and pour the sauce over everything.",
            "Add the cornstarch slurry and toss everything together for 1-2 minutes until the sauce thickens and coats the chicken.",
            "Serve over jasmine rice and garnish with sesame seeds."
        ],
        tip: "For extra crispy chicken, pat the pieces very dry with paper towels before searing and don't overcrowd the pan."
    },
    {
        id: 2,
        name: "One-Pan Garlic Butter Chicken & Rice",
        emoji: "\ud83c\udf57",
        description: "Juicy chicken thighs baked on a bed of garlic butter rice — one pan, zero fuss.",
        time: "40 min",
        servings: 4,
        difficulty: "Easy",
        cuisine: "American",
        dietary: [],
        matchIngredients: ["chicken", "rice", "garlic", "butter", "broccoli"],
        ingredients: [
            "4 bone-in chicken thighs",
            "1.5 cups long grain rice",
            "2.5 cups chicken broth",
            "4 cloves garlic, minced",
            "3 tbsp butter",
            "2 cups broccoli florets",
            "1 tsp paprika",
            "1 tsp onion powder",
            "Salt and pepper to taste",
            "Fresh parsley for garnish"
        ],
        instructions: [
            "Preheat oven to 400\u00b0F (200\u00b0C).",
            "Season chicken thighs generously with paprika, onion powder, salt, and pepper.",
            "Melt butter in a large oven-safe skillet over medium-high heat. Sear chicken skin-side down for 4-5 minutes until golden. Remove and set aside.",
            "Add garlic to the pan and cook 30 seconds. Add rice and stir to coat in the butter and garlic for 1 minute.",
            "Pour in chicken broth and bring to a simmer. Season with salt.",
            "Nestle the chicken thighs skin-side up on top of the rice. Tuck broccoli florets around the edges.",
            "Transfer to the oven and bake uncovered for 25 minutes until rice is tender and chicken reaches 165\u00b0F.",
            "Rest for 5 minutes, then garnish with fresh parsley and serve straight from the pan."
        ],
        tip: "Don't stir the rice while it bakes! This lets it develop a slightly crispy bottom layer (called tahdig in Persian cooking)."
    },
    {
        id: 3,
        name: "Creamy Tuscan Pasta",
        emoji: "\ud83c\udf5d",
        description: "Sun-dried tomatoes, garlic, spinach, and parmesan in a silky cream sauce over penne.",
        time: "20 min",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Italian",
        dietary: ["vegetarian"],
        matchIngredients: ["pasta", "tomatoes", "garlic", "basil", "parmesan", "cream", "spinach"],
        ingredients: [
            "1 lb penne pasta",
            "1/2 cup sun-dried tomatoes, chopped",
            "3 cloves garlic, minced",
            "3 cups fresh spinach",
            "1 cup heavy cream",
            "1/2 cup grated parmesan",
            "1/4 cup fresh basil, torn",
            "2 tbsp olive oil",
            "1/4 tsp red pepper flakes",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Cook penne in salted boiling water according to package directions. Reserve 1 cup pasta water before draining.",
            "While pasta cooks, heat olive oil in a large skillet over medium heat.",
            "Add garlic and red pepper flakes, cook 30 seconds until fragrant.",
            "Add sun-dried tomatoes and cook for 2 minutes.",
            "Pour in heavy cream and bring to a gentle simmer. Cook for 3 minutes until slightly thickened.",
            "Add spinach and stir until wilted, about 1 minute.",
            "Toss in the drained pasta and parmesan. Stir until the sauce coats every piece. Add pasta water a splash at a time if it's too thick.",
            "Finish with fresh torn basil, a crack of black pepper, and serve immediately."
        ],
        tip: "Save that pasta water! The starch in it is like magic — it helps the cream sauce cling to the pasta instead of pooling at the bottom."
    },
    {
        id: 4,
        name: "Street-Style Black Bean Tacos",
        emoji: "\ud83c\udf2e",
        description: "Crispy spiced black beans, fresh avocado crema, pickled onions, and cotija on warm tortillas.",
        time: "15 min",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Mexican",
        dietary: ["vegetarian"],
        matchIngredients: ["tortillas", "black beans", "avocado", "lime", "cilantro", "cheese"],
        ingredients: [
            "8 small corn or flour tortillas",
            "2 cans (15 oz) black beans, drained and rinsed",
            "1 ripe avocado",
            "1/4 cup sour cream",
            "2 limes (1 juiced, 1 cut into wedges)",
            "1/2 cup fresh cilantro, chopped",
            "1/2 cup crumbled cotija or queso fresco",
            "1 tsp cumin",
            "1 tsp smoked paprika",
            "1/2 tsp chili powder",
            "1 small red onion, thinly sliced",
            "2 tbsp olive oil",
            "Salt to taste"
        ],
        instructions: [
            "Mash avocado with sour cream, half the lime juice, and a pinch of salt to make the crema. Set aside.",
            "Heat olive oil in a skillet over medium-high heat. Add black beans, cumin, smoked paprika, and chili powder.",
            "Cook for 4-5 minutes, smashing about half the beans with a fork. Season with salt and remaining lime juice.",
            "Warm tortillas directly over a gas flame for 15 seconds per side (or in a dry skillet).",
            "Spoon the spiced beans onto each tortilla.",
            "Top with avocado crema, sliced red onion, crumbled cheese, and fresh cilantro.",
            "Serve with lime wedges on the side."
        ],
        tip: "For quick pickled onions: soak the sliced red onion in lime juice with a pinch of salt and sugar for 10 minutes. Game changer."
    },
    {
        id: 5,
        name: "Mediterranean Grain Bowl",
        emoji: "\ud83e\udd57",
        description: "Herbed quinoa, roasted chickpeas, cucumber, cherry tomatoes, feta, and lemon-tahini drizzle.",
        time: "30 min",
        servings: 2,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        dietary: ["vegetarian", "gluten-free"],
        matchIngredients: ["quinoa", "chickpeas", "cucumber", "tomatoes", "feta", "lemon", "olive oil"],
        ingredients: [
            "1 cup quinoa",
            "1 can (15 oz) chickpeas, drained and patted dry",
            "1 cup cherry tomatoes, halved",
            "1 English cucumber, diced",
            "1/2 cup crumbled feta",
            "1/4 cup kalamata olives, halved",
            "2 tbsp tahini",
            "1 lemon, juiced",
            "2 tbsp olive oil",
            "1 tsp cumin",
            "1 tsp paprika",
            "Fresh parsley and mint",
            "Salt and pepper"
        ],
        instructions: [
            "Cook quinoa according to package directions. Fluff with a fork and let cool slightly.",
            "Preheat oven to 425\u00b0F. Toss chickpeas with 1 tbsp olive oil, cumin, paprika, salt and pepper. Spread on a baking sheet.",
            "Roast chickpeas for 20-25 minutes, shaking the pan halfway, until crispy and golden.",
            "Make the dressing: whisk tahini, lemon juice, 1 tbsp olive oil, and 2-3 tbsp warm water until smooth and pourable.",
            "Divide quinoa between bowls. Arrange cucumber, cherry tomatoes, olives, and feta on top.",
            "Add the crispy roasted chickpeas.",
            "Drizzle generously with lemon-tahini dressing and finish with fresh herbs."
        ],
        tip: "The secret to truly crispy chickpeas: dry them REALLY well with paper towels before roasting, and don't open the oven door for the first 15 minutes."
    },
    {
        id: 6,
        name: "Spicy Garlic Shrimp with Zoodles",
        emoji: "\ud83e\udd90",
        description: "Plump shrimp in a fiery garlic-chili oil tossed with fresh zucchini noodles.",
        time: "15 min",
        servings: 2,
        difficulty: "Easy",
        cuisine: "Asian",
        dietary: ["keto", "gluten-free"],
        matchIngredients: ["shrimp", "zucchini", "garlic", "chili", "lemon", "olive oil"],
        ingredients: [
            "1 lb large shrimp, peeled and deveined",
            "3 medium zucchini, spiralized",
            "5 cloves garlic, thinly sliced",
            "1 tsp red pepper flakes",
            "3 tbsp olive oil",
            "1 lemon, juiced",
            "2 tbsp butter",
            "Fresh parsley, chopped",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Pat shrimp very dry and season with salt, pepper, and half the red pepper flakes.",
            "Heat olive oil in a large skillet over high heat. Add shrimp in a single layer and sear 2 minutes per side until pink and charred. Remove to a plate.",
            "Lower heat to medium. Add butter and sliced garlic to the same pan. Cook 1-2 minutes until garlic is golden (not brown!).",
            "Add remaining red pepper flakes and cook 15 seconds.",
            "Toss in zucchini noodles and cook 1-2 minutes, just until slightly softened but still snappy.",
            "Return shrimp to the pan, squeeze lemon juice over everything, and toss together.",
            "Plate immediately and finish with fresh parsley."
        ],
        tip: "Don't overcook the zoodles! They release water quickly. High heat and a quick toss is all you need — you want some bite."
    },
    {
        id: 7,
        name: "Classic Smash Burgers",
        emoji: "\ud83c\udf54",
        description: "Thin, crispy-edged patties with melted American cheese, special sauce, and pickles.",
        time: "15 min",
        servings: 4,
        difficulty: "Easy",
        cuisine: "American",
        dietary: [],
        matchIngredients: ["ground beef", "cheese", "lettuce", "tomato", "onion", "pickles", "buns"],
        ingredients: [
            "1 lb ground beef (80/20)",
            "4 brioche buns",
            "8 slices American cheese",
            "Dill pickle slices",
            "1 small onion, thinly sliced",
            "Shredded lettuce",
            "2 tbsp mayo",
            "1 tbsp ketchup",
            "1 tsp yellow mustard",
            "1 tsp pickle relish",
            "Salt and pepper",
            "1 tbsp butter"
        ],
        instructions: [
            "Mix mayo, ketchup, mustard, and pickle relish to make the special sauce. Set aside.",
            "Divide beef into 8 equal balls (about 2 oz each). DO NOT season yet.",
            "Heat a cast iron skillet or flat griddle over high heat until smoking hot.",
            "Place a ball on the cooking surface and immediately smash it FLAT with a sturdy spatula. Season the top generously with salt and pepper.",
            "Cook without moving for 2-3 minutes until the edges are deeply browned and crispy.",
            "Flip, immediately place a slice of cheese on each patty, and cook 1 more minute.",
            "Butter and toast the buns cut-side down in the pan for 30 seconds.",
            "Stack two patties per bun. Add special sauce, pickles, onion, and lettuce. Serve immediately."
        ],
        tip: "The smash is everything. Press down HARD right when the ball hits the pan — you have about 30 seconds before the proteins set and you lose the thin, crispy edge."
    },
    {
        id: 8,
        name: "Thai Coconut Curry Soup",
        emoji: "\ud83c\udf5b",
        description: "Rich coconut broth with tender vegetables, aromatic lemongrass, and a kick of Thai chilies.",
        time: "25 min",
        servings: 4,
        difficulty: "Medium",
        cuisine: "Asian",
        dietary: ["vegan", "gluten-free"],
        matchIngredients: ["coconut milk", "curry paste", "vegetables", "tofu", "rice", "lime"],
        ingredients: [
            "2 cans (14 oz) coconut milk",
            "2 tbsp red or green Thai curry paste",
            "1 block firm tofu, cubed",
            "1 red bell pepper, sliced",
            "1 cup snap peas",
            "1 cup mushrooms, sliced",
            "2 cups baby spinach",
            "1 stalk lemongrass, bruised",
            "3 kaffir lime leaves (or lime zest)",
            "1 tbsp soy sauce",
            "1 tbsp brown sugar",
            "1 lime, juiced",
            "Fresh Thai basil and cilantro",
            "Cooked jasmine rice for serving"
        ],
        instructions: [
            "Heat a large pot over medium heat. Spoon the thick cream from the top of one can of coconut milk into the pot.",
            "Add curry paste and fry in the coconut cream for 2 minutes, stirring constantly, until very fragrant.",
            "Add the rest of the coconut milk, lemongrass, and lime leaves. Bring to a gentle simmer.",
            "Add tofu and mushrooms, cook 5 minutes.",
            "Add bell pepper and snap peas, cook 3 more minutes until tender-crisp.",
            "Stir in spinach, soy sauce, brown sugar, and lime juice. Taste and adjust seasoning.",
            "Remove lemongrass stalk. Ladle over steamed jasmine rice.",
            "Garnish with fresh Thai basil, cilantro, and a squeeze of lime."
        ],
        tip: "Frying the curry paste in coconut cream (not oil) before adding liquid is the Thai restaurant secret. It blooms the spices and builds layers of flavor."
    },
    {
        id: 9,
        name: "Sheet Pan Lemon Herb Salmon",
        emoji: "\ud83e\udd69",
        description: "Flaky salmon fillets with roasted asparagus and baby potatoes in a bright lemon-dill butter.",
        time: "30 min",
        servings: 2,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        dietary: ["gluten-free"],
        matchIngredients: ["salmon", "lemon", "asparagus", "potatoes", "garlic", "herbs"],
        ingredients: [
            "2 salmon fillets (6 oz each)",
            "1 bunch asparagus, trimmed",
            "1 lb baby potatoes, halved",
            "4 cloves garlic, minced",
            "2 lemons (1 sliced, 1 juiced)",
            "3 tbsp olive oil",
            "2 tbsp butter, melted",
            "2 tbsp fresh dill, chopped",
            "1 tbsp fresh parsley, chopped",
            "Salt and pepper"
        ],
        instructions: [
            "Preheat oven to 425\u00b0F. Line a large sheet pan with parchment paper.",
            "Toss halved baby potatoes with 2 tbsp olive oil, salt, and pepper. Spread on the pan and roast for 15 minutes.",
            "Mix melted butter, lemon juice, garlic, and half the dill.",
            "Remove pan from oven. Push potatoes to the sides. Place salmon fillets in the center and arrange asparagus around them.",
            "Drizzle the lemon-butter mixture over the salmon and asparagus. Lay lemon slices on the salmon.",
            "Return to oven and roast 12-15 minutes until salmon flakes easily and asparagus is tender.",
            "Finish with remaining fresh dill, parsley, and a final squeeze of lemon."
        ],
        tip: "Take the salmon out of the fridge 15 minutes before cooking. Room-temp fish cooks more evenly — no more dry edges with a raw center."
    },
    {
        id: 10,
        name: "Loaded Sweet Potato Nachos",
        emoji: "\ud83e\udd54",
        description: "Crispy baked sweet potato rounds loaded with black beans, cheese, jalape\u00f1os, and all the fixings.",
        time: "35 min",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Mexican",
        dietary: ["vegetarian", "gluten-free"],
        matchIngredients: ["sweet potato", "black beans", "cheese", "jalape\u00f1o", "avocado", "lime"],
        ingredients: [
            "3 large sweet potatoes, sliced into 1/4 inch rounds",
            "1 can black beans, drained",
            "2 cups shredded Mexican cheese blend",
            "1 jalape\u00f1o, sliced",
            "1 avocado, diced",
            "1/4 cup sour cream",
            "1/4 cup pickled red onions",
            "Fresh cilantro",
            "1 lime, cut into wedges",
            "2 tbsp olive oil",
            "1 tsp chili powder",
            "1 tsp cumin",
            "Salt and pepper"
        ],
        instructions: [
            "Preheat oven to 425\u00b0F. Line two sheet pans with parchment paper.",
            "Toss sweet potato rounds with olive oil, chili powder, cumin, salt, and pepper.",
            "Arrange in a single layer on the pans. Bake 15 minutes, then flip and bake 10 more minutes until edges are crispy.",
            "Transfer all sweet potato rounds to one pan, overlapping slightly. Top with black beans and shredded cheese.",
            "Return to oven for 5 minutes until cheese is bubbly and golden.",
            "Remove and immediately top with diced avocado, jalape\u00f1o slices, pickled onions, and cilantro.",
            "Drizzle with sour cream and serve with lime wedges."
        ],
        tip: "The thinner you slice the sweet potatoes, the crispier they get. A mandoline slicer is your best friend here."
    }
];

// ─── Mock Meal Plan Data ─────────────────────────────────────────────
const MOCK_MEAL_PLANS = {
    Monday: { breakfast: "Avocado Toast with Poached Eggs", lunch: "Mediterranean Grain Bowl", dinner: "Honey Garlic Chicken Stir Fry" },
    Tuesday: { breakfast: "Greek Yogurt Parfait", lunch: "Street-Style Black Bean Tacos", dinner: "Creamy Tuscan Pasta" },
    Wednesday: { breakfast: "Smoothie Bowl", lunch: "Thai Coconut Curry Soup", dinner: "Sheet Pan Lemon Herb Salmon" },
    Thursday: { breakfast: "Oatmeal with Berries", lunch: "Classic Smash Burgers", dinner: "One-Pan Garlic Butter Chicken & Rice" },
    Friday: { breakfast: "Breakfast Tacos", lunch: "Spicy Garlic Shrimp with Zoodles", dinner: "Loaded Sweet Potato Nachos" },
    Saturday: { breakfast: "Pancakes & Bacon", lunch: "Mediterranean Grain Bowl", dinner: "Thai Coconut Curry Soup" },
    Sunday: { breakfast: "French Toast", lunch: "Street-Style Black Bean Tacos", dinner: "Honey Garlic Chicken Stir Fry" }
};

const MOCK_GROCERY_LIST = {
    "Produce": [
        "Broccoli (2 heads)", "Avocados (3)", "Limes (4)", "Lemons (3)", "Fresh cilantro (1 bunch)",
        "Fresh basil (1 bunch)", "Cherry tomatoes (1 pint)", "English cucumber (1)", "Baby spinach (5 oz bag)",
        "Red onion (2)", "Jalape\u00f1o (2)", "Zucchini (3)", "Asparagus (1 bunch)", "Sweet potatoes (3 large)",
        "Garlic (2 heads)", "Fresh ginger (1 knob)", "Red bell pepper (1)", "Snap peas (1 cup)",
        "Mushrooms (8 oz)", "Fresh dill (1 bunch)", "Fresh parsley (1 bunch)"
    ],
    "Protein": [
        "Chicken thighs (3 lbs)", "Large shrimp (1 lb)", "Salmon fillets (2 x 6oz)",
        "Ground beef 80/20 (1 lb)", "Firm tofu (1 block)", "Eggs (1 dozen)"
    ],
    "Dairy": [
        "Butter (1 stick)", "Heavy cream (1 cup)", "Parmesan (4 oz block)", "Feta (4 oz)",
        "Shredded Mexican cheese (2 cups)", "American cheese slices (8)", "Sour cream (8 oz)",
        "Greek yogurt (16 oz)"
    ],
    "Pantry": [
        "Jasmine rice (2 lbs)", "Penne pasta (1 lb)", "Quinoa (1 cup)", "Coconut milk (2 cans)",
        "Black beans (3 cans)", "Chickpeas (1 can)", "Sun-dried tomatoes (1 jar)", "Kalamata olives (small jar)",
        "Soy sauce", "Honey", "Tahini", "Thai curry paste (red or green)", "Sesame oil",
        "Rice vinegar", "Cornstarch", "Cumin", "Smoked paprika", "Chili powder"
    ],
    "Bakery": [
        "Brioche buns (4)", "Corn or flour tortillas (8)", "Bread for toast"
    ]
};

// ─── DOM Elements ────────────────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const ingredientInput = $('#ingredientInput');
const findRecipesBtn = $('#findRecipes');
const apiToggle = $('#apiToggle');
const modeLabel = $('#modeLabel');
const loadingSection = $('#loading');
const resultsSection = $('#results');
const recipeCards = $('#recipeCards');
const recipeDetail = $('#recipeDetail');
const detailContent = $('#detailContent');
const backToResults = $('#backToResults');
const errorBanner = $('#errorBanner');
const errorMessage = $('#errorMessage');
const dismissError = $('#dismissError');
const groceryModal = $('#groceryModal');
const groceryListContent = $('#groceryListContent');
const closeModal = $('#closeModal');
const copyGroceryList = $('#copyGroceryList');

// ─── API Toggle ──────────────────────────────────────────────────────
apiToggle.addEventListener('change', () => {
    useMockData = !apiToggle.checked;
    modeLabel.textContent = useMockData ? 'Mock Mode' : 'API Mode';

    if (!useMockData && (typeof ANTHROPIC_API_KEY === 'undefined' || ANTHROPIC_API_KEY === 'your-api-key-here')) {
        showError('Set your API key in config.js to use API mode. Switching back to mock.');
        apiToggle.checked = false;
        useMockData = true;
        modeLabel.textContent = 'Mock Mode';
    }
});

// ─── Quick Tags ──────────────────────────────────────────────────────
$$('.tag').forEach(tag => {
    tag.addEventListener('click', () => {
        ingredientInput.value = tag.dataset.ingredients;
        ingredientInput.focus();
    });
});

// ─── Find Recipes ────────────────────────────────────────────────────
findRecipesBtn.addEventListener('click', findRecipes);
ingredientInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        findRecipes();
    }
});

async function findRecipes() {
    const ingredients = ingredientInput.value.trim();
    if (!ingredients) {
        showError('Type some ingredients first!');
        return;
    }

    const dietary = $('#dietaryPref').value;
    const cuisine = $('#cuisinePref').value;
    const time = $('#timePref').value;

    show(loadingSection);
    hide(resultsSection);
    hide(recipeDetail);
    findRecipesBtn.disabled = true;

    try {
        if (useMockData) {
            currentRecipes = await getMockRecipes(ingredients, dietary, cuisine);
        } else {
            currentRecipes = await getApiRecipes(ingredients, dietary, cuisine, time);
        }
        renderRecipeCards(currentRecipes);
    } catch (err) {
        showError(err.message || 'Something went wrong finding recipes.');
    } finally {
        hide(loadingSection);
        findRecipesBtn.disabled = false;
    }
}

// ─── Mock Recipe Engine ──────────────────────────────────────────────
function getMockRecipes(ingredientsStr, dietary, cuisine) {
    return new Promise((resolve) => {
        // Simulate network delay
        setTimeout(() => {
            const inputIngredients = ingredientsStr.toLowerCase().split(/[,\n]+/).map(s => s.trim()).filter(Boolean);

            let scored = MOCK_RECIPES.map(recipe => {
                const matches = recipe.matchIngredients.filter(ri =>
                    inputIngredients.some(ii => ri.includes(ii) || ii.includes(ri))
                );
                return { ...recipe, score: matches.length };
            });

            // Filter by preferences
            if (dietary) {
                const dietaryMatches = scored.filter(r => r.dietary.includes(dietary));
                if (dietaryMatches.length > 0) scored = dietaryMatches;
            }
            if (cuisine) {
                const cuisineMatches = scored.filter(r => r.cuisine.toLowerCase() === cuisine.toLowerCase());
                if (cuisineMatches.length > 0) scored = cuisineMatches;
            }

            // Sort by match score, take top results
            scored.sort((a, b) => b.score - a.score);
            const results = scored.slice(0, 6);

            // If nothing matched well, return a random selection
            if (results[0]?.score === 0) {
                const shuffled = [...MOCK_RECIPES].sort(() => Math.random() - 0.5);
                resolve(shuffled.slice(0, 4));
            } else {
                resolve(results);
            }
        }, 800);
    });
}

// ─── Claude API Engine ───────────────────────────────────────────────
async function getApiRecipes(ingredientsStr, dietary, cuisine, time) {
    const dietaryNote = dietary ? ` The recipes should be ${dietary}.` : '';
    const cuisineNote = cuisine ? ` Prefer ${cuisine} cuisine.` : '';
    const timeNote = time ? ` Each recipe should take under ${time} minutes.` : '';

    const prompt = `I have these ingredients: ${ingredientsStr}.${dietaryNote}${cuisineNote}${timeNote}

Suggest 3-4 recipes I can make. Return ONLY valid JSON (no markdown, no backticks) as an array of objects with these fields:
- name (string)
- emoji (single food emoji)
- description (1 sentence)
- time (e.g. "25 min")
- servings (number)
- difficulty ("Easy", "Medium", or "Hard")
- cuisine (string)
- ingredients (array of strings with amounts)
- instructions (array of step strings)
- tip (one chef's tip string)`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 2048,
            messages: [{ role: 'user', content: prompt }]
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.content[0].text;
    return JSON.parse(text);
}

// ─── Render Recipe Cards ─────────────────────────────────────────────
function renderRecipeCards(recipes) {
    recipeCards.innerHTML = recipes.map((recipe, i) => `
        <div class="recipe-card" data-index="${i}">
            <span class="emoji">${recipe.emoji}</span>
            <h3>${recipe.name}</h3>
            <p class="description">${recipe.description}</p>
            <div class="recipe-meta">
                <span>\u23f1 ${recipe.time}</span>
                <span>\ud83c\udf7d\ufe0f ${recipe.servings} servings</span>
                <span>${recipe.difficulty}</span>
            </div>
        </div>
    `).join('');

    show(resultsSection);
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Attach click handlers
    $$('.recipe-card').forEach(card => {
        card.addEventListener('click', () => {
            const index = parseInt(card.dataset.index);
            showRecipeDetail(recipes[index]);
        });
    });
}

// ─── Recipe Detail View ──────────────────────────────────────────────
function showRecipeDetail(recipe) {
    hide(resultsSection);
    show(recipeDetail);

    detailContent.innerHTML = `
        <div class="detail-header">
            <span class="emoji">${recipe.emoji}</span>
            <h2>${recipe.name}</h2>
            <p class="description">${recipe.description}</p>
            <div class="detail-meta">
                <span class="meta-badge">\u23f1 ${recipe.time}</span>
                <span class="meta-badge">\ud83c\udf7d\ufe0f ${recipe.servings} servings</span>
                <span class="meta-badge">${recipe.difficulty}</span>
                <span class="meta-badge">${recipe.cuisine || ''}</span>
            </div>
        </div>
        <div class="detail-columns">
            <div class="ingredients-list">
                <h3>Ingredients</h3>
                <ul>
                    ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>
            </div>
            <div class="instructions-list">
                <h3>Instructions</h3>
                <ol>
                    ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
        </div>
        ${recipe.tip ? `<div class="chef-tip"><strong>Chef's Tip</strong>${recipe.tip}</div>` : ''}
    `;

    recipeDetail.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

backToResults.addEventListener('click', () => {
    hide(recipeDetail);
    show(resultsSection);
});

// ─── Meal Planner ────────────────────────────────────────────────────
$$('.day-card').forEach(card => {
    card.addEventListener('click', () => {
        const day = card.dataset.day;
        fillDay(day, card);
    });
});

function fillDay(day, card) {
    const meals = MOCK_MEAL_PLANS[day];
    if (!meals) return;

    weekPlan[day] = meals;
    card.classList.add('filled');

    const mealsDiv = card.querySelector('.day-meals');
    mealsDiv.innerHTML = `
        <div class="meal-entry"><span class="meal-label">AM</span> ${meals.breakfast}</div>
        <div class="meal-entry"><span class="meal-label">Lunch</span> ${meals.lunch}</div>
        <div class="meal-entry"><span class="meal-label">PM</span> ${meals.dinner}</div>
    `;
}

$('#fillWeek').addEventListener('click', () => {
    $$('.day-card').forEach(card => {
        fillDay(card.dataset.day, card);
    });
});

$('#clearWeek').addEventListener('click', () => {
    weekPlan = {};
    $$('.day-card').forEach(card => {
        card.classList.remove('filled');
        card.querySelector('.day-meals').innerHTML = '<p class="empty-day">Click to plan</p>';
    });
});

// ─── Grocery List ────────────────────────────────────────────────────
$('#generateGroceryList').addEventListener('click', () => {
    if (Object.keys(weekPlan).length === 0) {
        showError('Fill in at least one day first!');
        return;
    }

    groceryListContent.innerHTML = Object.entries(MOCK_GROCERY_LIST).map(([category, items]) => `
        <div class="grocery-category">
            <h4>${category}</h4>
            <ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
    `).join('');

    show(groceryModal);
});

closeModal.addEventListener('click', () => hide(groceryModal));
groceryModal.addEventListener('click', (e) => {
    if (e.target === groceryModal) hide(groceryModal);
});

copyGroceryList.addEventListener('click', () => {
    const text = Object.entries(MOCK_GROCERY_LIST)
        .map(([cat, items]) => `${cat}:\n${items.map(i => `  \u2610 ${i}`).join('\n')}`)
        .join('\n\n');

    navigator.clipboard.writeText(text).then(() => {
        copyGroceryList.textContent = 'Copied!';
        setTimeout(() => { copyGroceryList.textContent = 'Copy to Clipboard'; }, 2000);
    });
});

// ─── Utilities ───────────────────────────────────────────────────────
function show(el) { el.classList.remove('hidden'); }
function hide(el) { el.classList.add('hidden'); }

function showError(msg) {
    errorMessage.textContent = msg;
    show(errorBanner);
    setTimeout(() => hide(errorBanner), 5000);
}

dismissError.addEventListener('click', () => hide(errorBanner));

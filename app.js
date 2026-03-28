// Sip & Claude: AI Meal Planner
// Supports both mock data (default) and live Claude API

// Fallback if config.js is missing (it's gitignored)
if (typeof ANTHROPIC_API_KEY === 'undefined') {
    window.ANTHROPIC_API_KEY = 'your-api-key-here';
}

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

// ─── Mock Drink Database ─────────────────────────────────────────────
const MOCK_DRINKS = [
    // ── Sip & Claude Signature Drinks ──
    {
        id: 201,
        name: "The Claudtini",
        emoji: "\ud83c\udf78",
        description: "Stirred with artificial intelligence. Shaken by the results.",
        time: "5 min",
        servings: 1,
        strength: "signature",
        type: "cocktail",
        spirit: "vodka",
        isSignature: true,
        matchIngredients: ["vodka", "gin", "vermouth", "olive", "lemon", "martini"],
        ingredients: [
            "2 oz premium vodka (or London dry gin)",
            "0.5 oz dry vermouth",
            "Dash of orange bitters",
            "Lemon twist or olive for garnish",
            "Ice for stirring"
        ],
        instructions: [
            "Add vodka, dry vermouth, and a dash of orange bitters to a mixing glass filled with ice.",
            "Stir (never shake) for 30 seconds until ice cold. A proper Claudtini is precise.",
            "Strain into a chilled coupe or martini glass.",
            "Express a lemon twist over the surface and drop it in. Or go with an olive if you're feeling classic.",
            "Sip slowly. Let the intelligence settle in."
        ],
        tip: "The Claudtini is all about precision and clarity, just like good code. Stirring (not shaking) keeps it silky smooth with no air bubbles.",
        pairsWith: "Creamy Tuscan Pasta"
    },
    {
        id: 202,
        name: "Code on the Rocks",
        emoji: "\ud83e\udd43",
        description: "Bourbon, no bugs. Ships clean. Compiles on the first pour.",
        time: "3 min",
        servings: 1,
        strength: "signature",
        type: "cocktail",
        spirit: "bourbon",
        isSignature: true,
        matchIngredients: ["bourbon", "whiskey", "maple", "bitters", "orange", "cherry"],
        ingredients: [
            "2.5 oz bourbon",
            "0.5 oz pure maple syrup",
            "2 dashes Angostura bitters",
            "1 dash black walnut bitters (optional)",
            "Orange peel",
            "Luxardo cherry"
        ],
        instructions: [
            "Add maple syrup and bitters to a rocks glass. Stir to combine.",
            "Add one large ice cube.",
            "Pour bourbon over the ice.",
            "Stir slowly for 15-20 seconds.",
            "Express an orange peel over the glass, then drop it in.",
            "Add a Luxardo cherry. Zero bugs. Ships clean."
        ],
        tip: "Maple syrup instead of simple syrup gives this a warm, smoky depth that pairs perfectly with good bourbon. Like deploying on a Friday and it just works.",
        pairsWith: "Classic Smash Burgers"
    },
    {
        id: 203,
        name: "Antropical Punch",
        emoji: "\ud83c\udf79",
        description: "Fruity. Bold. Trained on a million tropical flavors.",
        time: "5 min",
        servings: 2,
        strength: "signature",
        type: "cocktail",
        spirit: "rum",
        isSignature: true,
        matchIngredients: ["rum", "pineapple", "passion fruit", "mango", "lime", "grenadine", "tropical"],
        ingredients: [
            "2 oz white rum",
            "1 oz dark rum (floated)",
            "2 oz pineapple juice",
            "1 oz passion fruit puree (or mango)",
            "0.75 oz fresh lime juice",
            "0.5 oz grenadine",
            "Dash of Angostura bitters",
            "Pineapple wedge, cherry, and mint for garnish"
        ],
        instructions: [
            "Combine white rum, pineapple juice, passion fruit puree, lime juice, and grenadine in a shaker with ice.",
            "Shake vigorously for 15 seconds.",
            "Strain into a tall glass filled with crushed ice.",
            "Float the dark rum on top by pouring slowly over the back of a spoon.",
            "Add a dash of Angostura bitters on the foam.",
            "Garnish with a pineapple wedge, cherry, and a mint sprig. Go bold."
        ],
        tip: "The dark rum float creates that sunset gradient. Don't stir it in \u2014 let the layers tell a story. Trained on a million tropical flavors, indeed.",
        pairsWith: "Thai Coconut Curry Soup"
    },
    {
        id: 204,
        name: "The Cowork Colada",
        emoji: "\ud83e\udd65",
        description: "Creamy, collaborative. Best enjoyed with open laptops and good WiFi.",
        time: "5 min",
        servings: 1,
        strength: "signature",
        type: "frozen",
        spirit: "rum",
        isSignature: true,
        matchIngredients: ["rum", "coconut", "pineapple", "cream", "espresso", "coffee", "colada"],
        ingredients: [
            "1.5 oz coconut rum",
            "0.5 oz espresso (or cold brew concentrate)",
            "2 oz cream of coconut",
            "2 oz pineapple juice",
            "1 cup ice",
            "Toasted coconut flakes for garnish",
            "Pineapple wedge"
        ],
        instructions: [
            "Add coconut rum, espresso, cream of coconut, pineapple juice, and ice to a blender.",
            "Blend until smooth and creamy.",
            "Pour into a glass rimmed with toasted coconut flakes.",
            "Garnish with a pineapple wedge.",
            "Open your laptop, connect to WiFi, and collaborate."
        ],
        tip: "The espresso is the secret weapon here \u2014 it cuts through the coconut sweetness and keeps you sharp for your next commit. Productivity in a glass.",
        pairsWith: "One-Pan Garlic Butter Chicken & Rice"
    },
    // ── Classic Cocktails ──
    {
        id: 101,
        name: "Classic Margarita",
        emoji: "\ud83c\udf4b",
        description: "Tart, salty, and perfectly balanced — the queen of tequila cocktails.",
        time: "5 min",
        servings: 1,
        strength: "medium",
        type: "cocktail",
        spirit: "tequila",
        matchIngredients: ["tequila", "lime", "agave", "salt", "triple sec", "orange liqueur"],
        ingredients: [
            "2 oz blanco tequila",
            "1 oz fresh lime juice",
            "0.75 oz agave nectar (or simple syrup)",
            "0.5 oz triple sec",
            "Lime wheel for garnish",
            "Flaky salt for rim"
        ],
        instructions: [
            "Run a lime wedge around the rim of a rocks glass and dip in flaky salt.",
            "Combine tequila, lime juice, agave, and triple sec in a shaker with ice.",
            "Shake hard for 15 seconds until the shaker is frosty cold.",
            "Strain over fresh ice in your salted glass.",
            "Garnish with a lime wheel."
        ],
        tip: "Fresh lime juice is non-negotiable. Bottled lime juice will ruin this drink. Squeeze it yourself — it takes 30 seconds and makes all the difference.",
        pairsWith: "Street-Style Black Bean Tacos"
    },
    {
        id: 102,
        name: "Bourbon Old Fashioned",
        emoji: "\ud83e\udd43",
        description: "The cocktail that started it all — spirit-forward, aromatic, timeless.",
        time: "3 min",
        servings: 1,
        strength: "strong",
        type: "cocktail",
        spirit: "bourbon",
        matchIngredients: ["bourbon", "whiskey", "bitters", "orange", "sugar", "cherry"],
        ingredients: [
            "2.5 oz bourbon (or rye whiskey)",
            "1 sugar cube (or 0.5 oz simple syrup)",
            "3 dashes Angostura bitters",
            "1 dash orange bitters",
            "Orange peel",
            "Luxardo cherry (optional)"
        ],
        instructions: [
            "Place the sugar cube in a rocks glass. Add bitters and a splash of water. Muddle until dissolved.",
            "Add one large ice cube (or a few regular cubes).",
            "Pour in the bourbon and stir gently for 20-30 seconds.",
            "Express an orange peel over the drink by holding it over the glass and giving it a firm twist. Drop it in.",
            "Garnish with a cherry if you like."
        ],
        tip: "Use one large ice cube instead of small ones. It melts slower, so your drink stays strong and cold without getting watered down.",
        pairsWith: "Classic Smash Burgers"
    },
    {
        id: 103,
        name: "Spicy Paloma",
        emoji: "\ud83c\udf36\ufe0f",
        description: "Grapefruit and tequila with a jalape\u00f1o kick — like a margarita's edgier cousin.",
        time: "5 min",
        servings: 1,
        strength: "medium",
        type: "cocktail",
        spirit: "tequila",
        matchIngredients: ["tequila", "grapefruit", "lime", "jalape\u00f1o", "soda", "salt"],
        ingredients: [
            "2 oz blanco tequila",
            "3 oz fresh grapefruit juice",
            "0.5 oz fresh lime juice",
            "0.5 oz agave nectar",
            "2-3 jalape\u00f1o slices",
            "Splash of club soda",
            "Tajin or chili salt for rim"
        ],
        instructions: [
            "Muddle 2 jalape\u00f1o slices in the bottom of a shaker.",
            "Add tequila, grapefruit juice, lime juice, and agave with ice.",
            "Shake well for 10 seconds.",
            "Rim a tall glass with Tajin or chili salt. Fill with fresh ice.",
            "Strain the cocktail into the glass and top with a splash of club soda.",
            "Garnish with a jalape\u00f1o slice and a grapefruit wedge."
        ],
        tip: "Control the heat: for mild spice, just muddle the jalape\u00f1o flesh. For serious heat, include the seeds and ribs.",
        pairsWith: "Loaded Sweet Potato Nachos"
    },
    {
        id: 104,
        name: "Cucumber Gin & Tonic",
        emoji: "\ud83e\udd52",
        description: "Crisp, botanical, and refreshing — the elegant garden party classic, elevated.",
        time: "3 min",
        servings: 1,
        strength: "medium",
        type: "cocktail",
        spirit: "gin",
        matchIngredients: ["gin", "tonic", "cucumber", "lime", "mint", "juniper"],
        ingredients: [
            "2 oz London dry gin",
            "4 oz premium tonic water",
            "3 thin cucumber slices",
            "1 lime wheel",
            "Fresh mint sprig",
            "Cracked black pepper (optional)"
        ],
        instructions: [
            "Place 2 cucumber slices in the bottom of a large wine glass or copa glass.",
            "Fill the glass with good ice (as much as will fit).",
            "Pour gin over the ice.",
            "Slowly pour tonic down the side of the glass (don't stir — you'll lose the bubbles).",
            "Garnish with remaining cucumber slice, lime wheel, and mint sprig.",
            "Optional: a crack of black pepper on top for an extra aromatic hit."
        ],
        tip: "The tonic matters more than the gin. A cheap tonic will ruin an expensive gin. Fever-Tree or Q Tonic are worth the extra dollar.",
        pairsWith: "Sheet Pan Lemon Herb Salmon"
    },
    {
        id: 105,
        name: "Pi\u00f1a Colada",
        emoji: "\ud83c\udf4d",
        description: "Creamy coconut and pineapple blended with rum — instant vacation in a glass.",
        time: "5 min",
        servings: 1,
        strength: "medium",
        type: "frozen",
        spirit: "rum",
        matchIngredients: ["rum", "coconut", "coconut cream", "pineapple", "cream of coconut"],
        ingredients: [
            "2 oz white rum",
            "3 oz pineapple juice",
            "1.5 oz cream of coconut (Coco Lopez)",
            "1 cup ice",
            "Pineapple wedge for garnish",
            "Maraschino cherry"
        ],
        instructions: [
            "Add rum, pineapple juice, cream of coconut, and ice to a blender.",
            "Blend on high until smooth and frothy (about 20 seconds).",
            "Pour into a hurricane glass or any tall glass.",
            "Garnish with a pineapple wedge and cherry.",
            "Serve with a straw and zero regrets."
        ],
        tip: "Cream of coconut (sweetened, like Coco Lopez) is NOT the same as coconut cream or coconut milk. This is the secret to a real pi\u00f1a colada.",
        pairsWith: "Thai Coconut Curry Soup"
    },
    {
        id: 106,
        name: "Moscow Mule",
        emoji: "\ud83e\udd4a",
        description: "Vodka, ginger beer, and lime — fizzy, snappy, and perfect in a copper mug.",
        time: "3 min",
        servings: 1,
        strength: "medium",
        type: "cocktail",
        spirit: "vodka",
        matchIngredients: ["vodka", "ginger beer", "ginger", "lime", "mint"],
        ingredients: [
            "2 oz vodka",
            "4 oz ginger beer (not ginger ale!)",
            "0.5 oz fresh lime juice",
            "Lime wheel for garnish",
            "Fresh mint sprig"
        ],
        instructions: [
            "Fill a copper mug (or any glass) with ice.",
            "Pour in vodka and lime juice.",
            "Top with ginger beer.",
            "Give it one gentle stir to combine.",
            "Garnish with a lime wheel and a mint sprig."
        ],
        tip: "Ginger beer and ginger ale are NOT the same. Ginger beer is spicier, less sweet, and has actual ginger bite. That's what makes this drink.",
        pairsWith: "Honey Garlic Chicken Stir Fry"
    },
    {
        id: 107,
        name: "Espresso Martini",
        emoji: "\u2615",
        description: "Coffee meets cocktail — rich, frothy, and guaranteed to keep the party going.",
        time: "5 min",
        servings: 1,
        strength: "strong",
        type: "cocktail",
        spirit: "vodka",
        matchIngredients: ["vodka", "espresso", "coffee", "kahlua", "coffee liqueur"],
        ingredients: [
            "2 oz vodka",
            "1 oz fresh espresso (cooled slightly)",
            "0.75 oz coffee liqueur (Kahlua)",
            "0.5 oz simple syrup",
            "3 coffee beans for garnish"
        ],
        instructions: [
            "Pull a fresh shot of espresso and let it cool for 1-2 minutes (hot espresso will melt the ice too fast).",
            "Add vodka, espresso, coffee liqueur, and simple syrup to a shaker with ice.",
            "Shake HARD for 20 seconds — you want a thick, foamy top.",
            "Double strain into a chilled coupe or martini glass.",
            "Garnish with 3 coffee beans on top of the foam."
        ],
        tip: "The vigorous shake is everything. The natural oils in espresso create that beautiful crema-like foam on top, but only if you really commit to the shake.",
        pairsWith: "Creamy Tuscan Pasta"
    },
    {
        id: 108,
        name: "Watermelon Mint Cooler",
        emoji: "\ud83c\udf49",
        description: "Fresh watermelon, lime, and mint — all the summer vibes, no alcohol needed.",
        time: "5 min",
        servings: 2,
        strength: "none",
        type: "mocktail",
        spirit: "",
        matchIngredients: ["watermelon", "mint", "lime", "sparkling water", "fruit", "agave"],
        ingredients: [
            "2 cups fresh watermelon, cubed",
            "6-8 fresh mint leaves",
            "1 oz fresh lime juice",
            "0.5 oz agave nectar",
            "Sparkling water",
            "Watermelon slice and mint for garnish"
        ],
        instructions: [
            "Blend watermelon until smooth. Strain through a fine mesh strainer to remove pulp (optional).",
            "Muddle mint leaves gently with lime juice and agave in the bottom of a glass.",
            "Fill the glass with ice.",
            "Pour watermelon juice over the ice, filling about 2/3 of the glass.",
            "Top with sparkling water and stir gently.",
            "Garnish with a small watermelon slice and a mint sprig."
        ],
        tip: "Freeze watermelon cubes ahead of time and use them as ice — your drink stays cold without getting diluted.",
        pairsWith: "Mediterranean Grain Bowl"
    },
    {
        id: 109,
        name: "Aperol Spritz",
        emoji: "\ud83c\udf4a",
        description: "Bitter, bubbly, and bright orange — the Italian aperitivo that conquered the world.",
        time: "2 min",
        servings: 1,
        strength: "light",
        type: "cocktail",
        spirit: "",
        matchIngredients: ["aperol", "prosecco", "sparkling", "orange", "soda"],
        ingredients: [
            "3 oz Aperol",
            "3 oz Prosecco",
            "1 oz club soda",
            "Orange slice for garnish",
            "Ice (lots of it)"
        ],
        instructions: [
            "Fill a large wine glass with ice.",
            "Pour in the Aperol.",
            "Add the Prosecco.",
            "Top with a splash of club soda.",
            "Garnish with an orange slice.",
            "Do NOT stir — let the layers settle naturally."
        ],
        tip: "The ratio is 3-3-1 (Aperol-Prosecco-Soda). Many places over-pour the Aperol and it gets too bitter. Keep it balanced.",
        pairsWith: "Creamy Tuscan Pasta"
    },
    {
        id: 110,
        name: "Texas Ranch Water",
        emoji: "\ud83e\udd20",
        description: "Tequila, Topo Chico, and lime — the unofficial drink of Texas. Simple. Perfect.",
        time: "2 min",
        servings: 1,
        strength: "medium",
        type: "cocktail",
        spirit: "tequila",
        matchIngredients: ["tequila", "topo chico", "sparkling water", "lime"],
        ingredients: [
            "2 oz blanco tequila",
            "1 oz fresh lime juice",
            "Topo Chico (or any good mineral water)",
            "Lime wedge for garnish",
            "Pinch of salt (optional)"
        ],
        instructions: [
            "Fill a tall glass (or mason jar, this is Texas) with ice.",
            "Pour in tequila and fresh lime juice.",
            "Top with ice-cold Topo Chico.",
            "Give it one quick stir.",
            "Squeeze a lime wedge on top and drop it in.",
            "Optional: add a pinch of salt to enhance everything."
        ],
        tip: "This MUST be made with Topo Chico. The minerality is different from regular sparkling water. Trust the Texans on this one.",
        pairsWith: "Street-Style Black Bean Tacos"
    },
    {
        id: 111,
        name: "Lavender Honey Lemonade",
        emoji: "\ud83d\udc9c",
        description: "Floral, sweet, and utterly refreshing — fancy lemonade that looks as good as it tastes.",
        time: "10 min",
        servings: 4,
        strength: "none",
        type: "mocktail",
        spirit: "",
        matchIngredients: ["lemon", "honey", "lavender", "sparkling water", "fruit"],
        ingredients: [
            "1 cup fresh lemon juice (about 6 lemons)",
            "3 tbsp honey",
            "1 tbsp dried culinary lavender",
            "3 cups cold water",
            "Sparkling water (optional, for fizz)",
            "Lemon slices and lavender sprigs for garnish"
        ],
        instructions: [
            "Make lavender honey: heat honey with 2 tbsp water and the dried lavender in a small saucepan until warm. Let steep 5 minutes, then strain.",
            "In a pitcher, combine lemon juice, lavender honey, and cold water.",
            "Stir well and taste — add more honey if needed.",
            "Serve over ice in tall glasses.",
            "Top each glass with a splash of sparkling water if you want fizz.",
            "Garnish with lemon slices and a small lavender sprig."
        ],
        tip: "Use culinary lavender, not the decorative kind. A little goes a long way — too much and it'll taste like soap.",
        pairsWith: "Mediterranean Grain Bowl"
    },
    {
        id: 112,
        name: "Dark & Stormy",
        emoji: "\u26c8\ufe0f",
        description: "Dark rum floated over spicy ginger beer — moody, bold, and deceptively easy.",
        time: "3 min",
        servings: 1,
        strength: "strong",
        type: "cocktail",
        spirit: "rum",
        matchIngredients: ["rum", "dark rum", "ginger beer", "lime"],
        ingredients: [
            "2 oz dark rum (Goslings is traditional)",
            "4 oz ginger beer",
            "0.5 oz fresh lime juice",
            "Lime wedge for garnish"
        ],
        instructions: [
            "Fill a highball glass with ice.",
            "Pour ginger beer and lime juice over the ice.",
            "Slowly float dark rum over the top by pouring over the back of a bar spoon.",
            "The rum should sit on top, creating the 'stormy' look.",
            "Garnish with a lime wedge. Stir before drinking (or don't — your call)."
        ],
        tip: "The float is what makes this drink photogenic. Pour the rum slowly over the back of a spoon held just above the ginger beer surface.",
        pairsWith: "Spicy Garlic Shrimp with Zoodles"
    }
];

// ─── Mock Meal Plan Data ─────────────────────────────────────────────
const MOCK_MEAL_PLANS = {
    Monday: { breakfast: "Avocado Toast with Poached Eggs", lunch: "Mediterranean Grain Bowl", dinner: "Honey Garlic Chicken Stir Fry", drink: "Moscow Mule" },
    Tuesday: { breakfast: "Greek Yogurt Parfait", lunch: "Street-Style Black Bean Tacos", dinner: "Creamy Tuscan Pasta", drink: "Aperol Spritz" },
    Wednesday: { breakfast: "Smoothie Bowl", lunch: "Thai Coconut Curry Soup", dinner: "Sheet Pan Lemon Herb Salmon", drink: "Cucumber Gin & Tonic" },
    Thursday: { breakfast: "Oatmeal with Berries", lunch: "Classic Smash Burgers", dinner: "One-Pan Garlic Butter Chicken & Rice", drink: "Bourbon Old Fashioned" },
    Friday: { breakfast: "Breakfast Tacos", lunch: "Spicy Garlic Shrimp with Zoodles", dinner: "Loaded Sweet Potato Nachos", drink: "Spicy Paloma" },
    Saturday: { breakfast: "Pancakes & Bacon", lunch: "Mediterranean Grain Bowl", dinner: "Thai Coconut Curry Soup", drink: "Pi\u00f1a Colada" },
    Sunday: { breakfast: "French Toast", lunch: "Street-Style Black Bean Tacos", dinner: "Honey Garlic Chicken Stir Fry", drink: "Texas Ranch Water" }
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
    ],
    "Bar": [
        "Blanco tequila (750ml)", "Bourbon (750ml)", "Vodka (750ml)", "London dry gin (750ml)",
        "White rum (750ml)", "Dark rum (750ml)", "Aperol (750ml)", "Triple sec",
        "Coffee liqueur (Kahlua)", "Angostura bitters", "Orange bitters",
        "Topo Chico (6-pack)", "Ginger beer (4-pack)", "Premium tonic water (4-pack)",
        "Club soda", "Prosecco (1 bottle)", "Limes (bag of 10)", "Lemons (6)",
        "Fresh mint (2 bunches)", "Agave nectar", "Simple syrup", "Tajin seasoning",
        "Flaky salt", "Luxardo cherries"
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
        <div class="meal-entry"><span class="meal-label">Sip</span> ${meals.drink}</div>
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

// ─── Drink Finder ───────────────────────────────────────────────────
const drinkInput = $('#drinkInput');
const findDrinksBtn = $('#findDrinks');
const drinkLoading = $('#drinkLoading');
const drinkResults = $('#drinkResults');
const drinkCards = $('#drinkCards');
const drinkDetail = $('#drinkDetail');
const drinkDetailContent = $('#drinkDetailContent');
const backToDrinks = $('#backToDrinks');

let currentDrinks = [];

// Quick drink tags
$$('.drink-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        drinkInput.value = tag.dataset.ingredients;
        drinkInput.focus();
    });
});

findDrinksBtn.addEventListener('click', findDrinks);
drinkInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        findDrinks();
    }
});

async function findDrinks() {
    const ingredients = drinkInput.value.trim();
    if (!ingredients) {
        showError('Tell us what you have to work with!');
        return;
    }

    show(drinkLoading);
    hide(drinkResults);
    hide(drinkDetail);
    findDrinksBtn.disabled = true;

    try {
        currentDrinks = await getMockDrinks(ingredients);
        renderDrinkCards(currentDrinks);
    } catch (err) {
        showError(err.message || 'Something went wrong mixing drinks.');
    } finally {
        hide(drinkLoading);
        findDrinksBtn.disabled = false;
    }
}

function getMockDrinks(ingredientsStr) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const input = ingredientsStr.toLowerCase().split(/[,\n]+/).map(s => s.trim()).filter(Boolean);
            const drinkType = $('#drinkTypePref').value;
            const spirit = $('#spiritPref').value;
            const strength = $('#strengthPref').value;

            // Check if searching for signatures
            const wantsSignatures = input.some(i => ['claudtini', 'code', 'antropical', 'cowork', 'signature', 'sip'].includes(i));
            if (wantsSignatures) {
                resolve(MOCK_DRINKS.filter(d => d.isSignature));
                return;
            }

            let scored = MOCK_DRINKS.map(drink => {
                const matches = drink.matchIngredients.filter(di =>
                    input.some(ii => di.includes(ii) || ii.includes(di))
                );
                return { ...drink, score: matches.length + (drink.isSignature ? 0.5 : 0) };
            });

            if (drinkType) {
                const filtered = scored.filter(d => d.type === drinkType);
                if (filtered.length > 0) scored = filtered;
            }
            if (spirit) {
                const filtered = scored.filter(d => d.spirit === spirit);
                if (filtered.length > 0) scored = filtered;
            }
            if (strength) {
                const filtered = scored.filter(d => d.strength === strength);
                if (filtered.length > 0) scored = filtered;
            }

            scored.sort((a, b) => b.score - a.score);
            const results = scored.slice(0, 6);

            if (results[0]?.score === 0) {
                const shuffled = [...MOCK_DRINKS].sort(() => Math.random() - 0.5);
                resolve(shuffled.slice(0, 4));
            } else {
                resolve(results);
            }
        }, 600);
    });
}

function renderDrinkCards(drinks) {
    // Sort so signature drinks appear first
    const sorted = [...drinks].sort((a, b) => (b.isSignature ? 1 : 0) - (a.isSignature ? 1 : 0));
    drinkCards.innerHTML = sorted.map((drink, i) => `
        <div class="drink-card ${drink.isSignature ? 'signature-card' : ''}" data-index="${i}">
            <span class="emoji">${drink.emoji}</span>
            <h3>${drink.name}${drink.isSignature ? '<span class="signature-badge">Sip & Claude</span>' : ''}</h3>
            <p class="description">${drink.description}</p>
            <div class="drink-meta">
                <span>\u23f1 ${drink.time}</span>
                <span><span class="strength-badge strength-${drink.strength}">${drink.isSignature ? 'signature' : drink.strength || 'n/a'}</span></span>
                <span>${drink.type}</span>
            </div>
        </div>
    `).join('');
    // Update click handlers to use sorted array
    currentDrinks = sorted;

    show(drinkResults);
    drinkResults.scrollIntoView({ behavior: 'smooth', block: 'start' });

    $$('.drink-card').forEach(card => {
        card.addEventListener('click', () => {
            const index = parseInt(card.dataset.index);
            showDrinkDetail(drinks[index]);
        });
    });
}

function showDrinkDetail(drink) {
    hide(drinkResults);
    show(drinkDetail);
    drinkDetail.classList.add('drink-detail');

    drinkDetailContent.innerHTML = `
        <div class="detail-header">
            <span class="emoji">${drink.emoji}</span>
            <h2>${drink.name}</h2>
            <p class="description">${drink.description}</p>
            <div class="detail-meta">
                <span class="meta-badge">\u23f1 ${drink.time}</span>
                <span class="meta-badge">${drink.servings === 1 ? '1 drink' : drink.servings + ' drinks'}</span>
                <span class="meta-badge"><span class="strength-badge strength-${drink.strength}">${drink.strength}</span></span>
                <span class="meta-badge">${drink.type}</span>
                ${drink.spirit ? `<span class="meta-badge">${drink.spirit}</span>` : ''}
            </div>
        </div>
        <div class="detail-columns">
            <div class="ingredients-list">
                <h3>What You Need</h3>
                <ul>
                    ${drink.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>
            </div>
            <div class="instructions-list">
                <h3>How to Make It</h3>
                <ol>
                    ${drink.instructions.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
        </div>
        ${drink.tip ? `<div class="chef-tip"><strong>Bartender's Tip</strong>${drink.tip}</div>` : ''}
        ${drink.pairsWith ? `<div class="pairing-suggestion"><strong>Pairs great with:</strong> ${drink.pairsWith}</div>` : ''}
    `;

    drinkDetail.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

backToDrinks.addEventListener('click', () => {
    hide(drinkDetail);
    show(drinkResults);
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

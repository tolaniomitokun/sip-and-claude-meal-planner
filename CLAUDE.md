# Sip & Claude: AI Meal Planner & Recipe Builder

## What This Project Is
This is a starter project for the **Sip & Claude: Dallas** community event. The goal is to build an AI-powered meal planner that suggests recipes based on what ingredients you have.

## Who This Is For
Intermediate users who want to build something that connects to the Claude API. Some comfort with following along in the terminal is helpful but not required.

## What to Build
An AI meal planner web app where you can:
- Type in what ingredients you have (e.g., "chicken, rice, broccoli, soy sauce")
- Get recipe suggestions powered by Claude AI
- Choose a recipe and see full cooking instructions
- Optionally: plan meals for the week based on your preferences (dietary restrictions, cuisine type, etc.)
- Optionally: generate a grocery list from your meal plan

## Tech Stack
- HTML, CSS, JavaScript (frontend)
- Anthropic Claude API (AI backend)
- Single page app — everything in the browser
- No server needed — uses the Claude API directly from the frontend for demo purposes

## API Setup
The user needs an Anthropic API key to make this work:
1. Go to console.anthropic.com
2. Create an account or sign in
3. Navigate to API Keys
4. Generate a new key (starts with sk-ant-)
5. The key will be stored in a config.js file locally (never committed to git)

## How to Use This Project
1. The user cloned this repo and opened Claude Code
2. Help them build the meal planner step by step
3. Start with the UI — ingredient input, a "Find Recipes" button, and a results area
4. Then connect it to the Claude API to generate recipe suggestions
5. Then add the recipe detail view with full instructions
6. Bonus: add meal planning for the week and grocery list generation

## Guidelines
- Walk them through each step and explain the API connection
- Create a config.example.js file showing where to put the API key
- Add config.js to .gitignore so keys don't get committed
- Keep the UI clean and appetizing (food app should look warm and inviting)
- Use Claude Sonnet for the API calls (faster and cheaper for this use case)
- Handle errors gracefully — show friendly messages if the API call fails
- This is a learning project — prioritize clarity over complexity

import { useMemo, useState } from 'react'
import heroImage from './assets/hero.png'
import './App.css'

const sampleIngredients = 
['paneer', 'tomato', 'rice', 'spinach', 'eggs']

function createRecipe(ingredients, time) {
  const ingredientList = ingredients
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  const heroIngredient = ingredientList[0] || 'seasonal vegetables'
  const cookTime = time ? `${time} minutes` : '25 minutes'
  const supporting = ingredientList.slice(1, 4).join(', ') || 'garlic, herbs, and pantry spices'

  return {
    title: `Golden ${heroIngredient} Skillet`,
    time: cookTime,
    servings: '2 servings',
    difficulty: time && Number(time) <= 15 ? 'Quick' : 'Easy',
    intro: `A bright, AI-style recipe built around ${heroIngredient} with ${supporting}.`,
    steps: [
      `Prep ${ingredientList.slice(0, 3).join(', ') || heroIngredient} into bite-sized pieces.`,
      'Warm olive oil or butter in a pan, then bloom cumin, chili flakes, or black pepper for 30 seconds.',
      `Add ${heroIngredient} and cook until the edges turn glossy and lightly golden.`,
      'Fold in the remaining ingredients with a splash of water, stock, or coconut milk.',
      'Finish with lemon, fresh herbs, and a small knob of butter for a restaurant-style shine.',
    ],
    tips: [
      'Add yogurt or cream for a richer sauce.',
      'Serve with toast, rice, roti, or a crisp salad.',
      'Taste at the end and balance with salt, acid, and heat.',
    ],
  }
}

export default function App() {
  
  const [ingredients, setIngredients] = useState('')
  const [time, setTime] = useState('')
  const [recipe, setRecipe] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const ingredientCount = useMemo(
    () => ingredients.split(',').filter((item) => item.trim()).length,
    [ingredients],
  )

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!ingredients.trim()) {
      return
    }

    setIsLoading(true)
    window.setTimeout(() => {
      setRecipe(createRecipe(ingredients, time))
      setIsLoading(false)
    }, 700)
  }

  const addIngredient = (ingredient) => {
    const nextValue = ingredients.trim()
      ? `${ingredients.replace(/,\s*$/, '')}, ${ingredient}`
      : ingredient
    setIngredients(nextValue)
  }

  return (
  <>
    <main className="home-shell">
      <section className="hero-section" aria-label="AI recipe generator">
        <div className="hero-copy">
          <p className="eyebrow">AI Recipe Studio</p>
          <h1>Turn your kitchen ingredients into a colorful chef-style recipe.</h1>
          {/* <p className="hero-text">
            Enter what you have, add your available cooking time, and get a ready-to-cook recipe.
          </p>

          <form className="recipe-form" onSubmit={handleSubmit}>
            <label htmlFor="ingredients">Available ingredients</label>
            <textarea
              id="ingredients"
              value={ingredients}
              onChange={(event) => setIngredients(event.target.value)}
              placeholder="Example: paneer, tomato, onion, spinach"
              rows="5"
            />

            <div className="quick-picks" aria-label="Quick ingredient suggestions">
              {sampleIngredients.map((ingredient) => (
                <button
                  key={ingredient}
                  type="button"
                  onClick={() => addIngredient(ingredient)}
                >
                  {ingredient}
                </button>
              ))}
            </div>

            <div className="form-row">
              <div>
                <label htmlFor="time">Cooking time</label>
                <input
                  id="time"
                  type="number"
                  min="5"
                  max="180"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  placeholder="Optional"
                />
              </div>
              <div className="ingredient-meter">
                <span>{ingredientCount || 0}</span>
                ingredients
              </div>
            </div>

            <button className="generate-button" type="submit" disabled={!ingredients.trim() || isLoading}>
              {isLoading ? 'Creating recipe...' : 'Generate recipe'}
            </button>
          </form> */}
        </div>

        <div className="visual-stage" aria-hidden="true">
          <div className="plate-glow"></div>
          <img src={heroImage} alt="" className="hero-food" />
          <div className="floating-card card-one">
            <span>Fresh</span>
            <strong>Ingredients</strong>
          </div>
          <div className="floating-card card-two">
            <span>Smart</span>
            <strong>AI Recipe</strong>
          </div>
        </div>
      </section>

      <section className='main_section'>
        <p className="hero-text">
            Enter what you have, add your available cooking time, and get a ready-to-cook recipe.
          </p>

          <form className="recipe-form" onSubmit={handleSubmit}>
            <label htmlFor="ingredients">Available ingredients</label>
            <textarea
              id="ingredients"
              value={ingredients}
              onChange={(event) => setIngredients(event.target.value)}
              placeholder="Example: paneer, tomato, onion, spinach"
              rows="5"
            />

            <div className="quick-picks" aria-label="Quick ingredient suggestions">
              {sampleIngredients.map((ingredient) => (
                <button
                  key={ingredient}
                  type="button"
                  onClick={() => addIngredient(ingredient)}
                >
                  {ingredient}
                </button>
              ))}
            </div>

            <div className="form-row">
              <div>
                <label htmlFor="time">Cooking time</label>
                <input
                  id="time"
                  type="number"
                  min="5"
                  max="180"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  placeholder="Optional"
                />
              </div>
              <div className="ingredient-meter">
                <span>{ingredientCount || 0}</span>
                ingredients
              </div>
            </div>

            <button className="generate-button" type="submit" disabled={!ingredients.trim() || isLoading}>
              {isLoading ? 'Creating recipe...' : 'Generate recipe'}
            </button>
          </form>
        
      </section>

      <section className="result-section" aria-live="polite">
        <div className="result-panel">
          {recipe ? (
            <>
              <div className="result-header">
                <div>
                  <p className="eyebrow">Recipe ready</p>
                  <h2>{recipe.title}</h2>
                  <p>{recipe.intro}</p>
                </div>
                <div className="time-badge">{recipe.time}</div>
              </div>

              <div className="stats-grid">
                <div>
                  <span>Serves</span>
                  <strong>{recipe.servings}</strong>
                </div>
                <div>
                  <span>Level</span>
                  <strong>{recipe.difficulty}</strong>
                </div>
                <div>
                  <span>Style</span>
                  <strong>Fusion</strong>
                </div>
              </div>

              <div className="recipe-content">
                <div>
                  <h3>Method</h3>
                  <ol>
                    {recipe.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div className="tips-panel">
                  <h3>Chef Notes</h3>
                  {recipe.tips.map((tip) => (
                    <p key={tip}>{tip}</p>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="empty-result">
              <p className="eyebrow">Waiting for ingredients</p>
              <h2>Your recipe will appear here.</h2>
              <p>Add ingredients from your kitchen and press generate to preview the AI result.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  </>
  
  )
}
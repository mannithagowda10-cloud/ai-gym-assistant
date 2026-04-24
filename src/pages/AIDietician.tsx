import { useState } from 'react'
import '../styles/pages.css'

interface MealPlan {
  breakfast: string
  lunch: string
  dinner: string
  snacks: string
}

interface MealPlans {
  [key: string]: {
    [key: string]: MealPlan
  }
}

function AIDietician() {
  const [selectedDiet, setSelectedDiet] = useState('balanced')
  const [selectedGoal, setSelectedGoal] = useState('maintenance')

  const mealPlans: MealPlans = {
    balanced: {
      maintenance: {
        breakfast: 'Oatmeal with berries, nuts, and honey (450 cal)',
        lunch: 'Grilled chicken breast, brown rice, steamed vegetables (600 cal)',
        dinner: 'Salmon fillet, sweet potato, green salad (550 cal)',
        snacks: 'Greek yogurt, apple, almonds (200 cal)'
      },
      weightloss: {
        breakfast: 'Egg whites with whole wheat toast (300 cal)',
        lunch: 'Tuna salad with olive oil dressing (400 cal)',
        dinner: 'Lean turkey, quinoa, steamed broccoli (450 cal)',
        snacks: 'Protein shake, carrot sticks (200 cal)'
      }
    },
    highprotein: {
      maintenance: {
        breakfast: 'Greek yogurt with granola and protein powder (450 cal)',
        lunch: 'Chicken breast with pasta and vegetables (650 cal)',
        dinner: 'Beef steak, sweet potato, broccoli (650 cal)',
        snacks: 'Protein bar, cottage cheese (300 cal)'
      },
      weightloss: {
        breakfast: 'Egg white omelet with turkey (350 cal)',
        lunch: 'Grilled chicken, brown rice, beans (500 cal)',
        dinner: 'Fish fillet, quinoa, asparagus (480 cal)',
        snacks: 'Protein shake, almonds (200 cal)'
      }
    },
    lowcarb: {
      maintenance: {
        breakfast: 'Eggs, avocado, bacon (450 cal)',
        lunch: 'Steak salad with olive oil (500 cal)',
        dinner: 'Grilled chicken thighs, cauliflower rice (550 cal)',
        snacks: 'Cheese, nuts, olives (300 cal)'
      },
      weightloss: {
        breakfast: 'Spinach and mushroom omelet (300 cal)',
        lunch: 'Grilled fish with cucumber salad (380 cal)',
        dinner: 'Chicken breast, zucchini noodles (400 cal)',
        snacks: 'Hard boiled eggs, cheese (200 cal)'
      }
    }
  }

  const currentPlan = mealPlans[selectedDiet]?.[selectedGoal] || mealPlans.balanced.maintenance

  return (
    <main className="page dietician-page">
      <section className="section-header">
        <h1>🥗 AI Dietician</h1>
        <p>Personalized meal plans and nutrition guidance</p>
      </section>

      <section className="dietician-section">
        <div className="selection-container">
          <div className="selector-group">
            <label>Select Diet Type:</label>
            <div className="button-group">
              {['balanced', 'highprotein', 'lowcarb'].map(diet => (
                <button
                  key={diet}
                  className={`selector-btn ${selectedDiet === diet ? 'active' : ''}`}
                  onClick={() => setSelectedDiet(diet)}
                >
                  {diet === 'highprotein' ? 'High Protein' : diet === 'lowcarb' ? 'Low Carb' : 'Balanced'}
                </button>
              ))}
            </div>
          </div>

          <div className="selector-group">
            <label>Select Your Goal:</label>
            <div className="button-group">
              {['maintenance', 'weightloss'].map(goal => (
                <button
                  key={goal}
                  className={`selector-btn ${selectedGoal === goal ? 'active' : ''}`}
                  onClick={() => setSelectedGoal(goal)}
                >
                  {goal === 'weightloss' ? 'Weight Loss' : 'Maintenance'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="meal-plan">
          <h2>Your Personalized Meal Plan</h2>
          <div className="meals-grid">
            {Object.entries(currentPlan).map(([mealType, description]) => (
              <div key={mealType} className="meal-card">
                <h3>{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="nutrition-info">
          <h2>📊 Daily Nutrition Target</h2>
          <div className="nutrition-stats">
            <div className="nutrition-item">
              <div className="nutrition-label">Calories</div>
              <div className="nutrition-value">{selectedGoal === 'weightloss' ? '1,500-1,800' : '2,000-2,200'}</div>
            </div>
            <div className="nutrition-item">
              <div className="nutrition-label">Protein</div>
              <div className="nutrition-value">{selectedDiet === 'highprotein' ? '180g' : '120g'}</div>
            </div>
            <div className="nutrition-item">
              <div className="nutrition-label">Carbs</div>
              <div className="nutrition-value">{selectedDiet === 'lowcarb' ? '50g' : '200g'}</div>
            </div>
            <div className="nutrition-item">
              <div className="nutrition-label">Fats</div>
              <div className="nutrition-value">50-70g</div>
            </div>
          </div>
        </div>

        <div className="nutrition-tips">
          <h2>💡 Nutrition Tips</h2>
          <ul className="tips-list">
            <li>Drink at least 2-3 liters of water daily</li>
            <li>Eat meals at consistent times</li>
            <li>Prepare meals in advance (meal prep)</li>
            <li>Don't skip meals</li>
            <li>Track your food intake with an app</li>
            <li>Include vegetables in every meal</li>
          </ul>
        </div>
      </section>
    </main>
  )
}

export default AIDietician

import { useState } from 'react'
import '../styles/pages.css'

interface WorkoutPlans {
  [key: string]: {
    [key: string]: string[]
  }
}

function AIGymTrainer() {
  const [selectedLevel, setSelectedLevel] = useState('beginner')
  const [selectedGoal, setSelectedGoal] = useState('muscle')

  const workoutPlans: WorkoutPlans = {
    beginner: {
      muscle: ['Push-ups: 3x10', 'Squats: 3x10', 'Planks: 3x30s'],
      cardio: ['Jogging: 20 min', 'Jump rope: 3x2min', 'Burpees: 3x8'],
      strength: ['Dumbbell rows: 3x10', 'Chest press: 3x10', 'Leg press: 3x10']
    },
    intermediate: {
      muscle: ['Bench press: 4x8', 'Deadlifts: 4x5', 'Barbell rows: 4x8'],
      cardio: ['Running: 5K', 'HIIT: 20 min', 'Boxing: 30 min'],
      strength: ['Barbell squats: 4x6', 'Power cleans: 4x3', 'Pull-ups: 4x8']
    },
    advanced: {
      muscle: ['Heavy compounds: 5x3', 'Olympic lifts: 5x3', 'Specialized splits'],
      cardio: ['Long-distance runs', 'Advanced HIIT', 'Sport-specific training'],
      strength: ['1RM testing', 'Periodized training', 'Functional movements']
    }
  }

  return (
    <main className="page trainer-page">
      <section className="section-header">
        <h1>🏋️ AI Gym Trainer</h1>
        <p>Personalized workout plans powered by artificial intelligence</p>
      </section>

      <section className="trainer-section">
        <div className="selection-container">
          <div className="selector-group">
            <label>Select Your Level:</label>
            <div className="button-group">
              {['beginner', 'intermediate', 'advanced'].map(level => (
                <button
                  key={level}
                  className={`selector-btn ${selectedLevel === level ? 'active' : ''}`}
                  onClick={() => setSelectedLevel(level)}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="selector-group">
            <label>Select Your Goal:</label>
            <div className="button-group">
              {['muscle', 'cardio', 'strength'].map(goal => (
                <button
                  key={goal}
                  className={`selector-btn ${selectedGoal === goal ? 'active' : ''}`}
                  onClick={() => setSelectedGoal(goal)}
                >
                  {goal.charAt(0).toUpperCase() + goal.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="workout-plan">
          <h2>Your Personalized Workout Plan</h2>
          <div className="workout-details">
            <div className="plan-card">
              <h3>{selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)} Level - {selectedGoal.charAt(0).toUpperCase() + selectedGoal.slice(1)}</h3>
              <ul className="workout-list">
                {(workoutPlans[selectedLevel]?.[selectedGoal] || []).map((exercise: string, idx: number) => (
                  <li key={idx} className="workout-item">
                    <span className="exercise-check">✓</span>
                    {exercise}
                  </li>
                ))}
              </ul>
            </div>

            <div className="tips-card">
              <h3>💡 AI Tips</h3>
              <ul className="tips-list">
                <li>Warm up for 5-10 minutes before starting</li>
                <li>Rest 60-90 seconds between sets</li>
                <li>Maintain proper form over heavy weight</li>
                <li>Track your progress in the app</li>
                <li>Stay hydrated throughout your workout</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ai-recommendations">
          <h2>🤖 AI Recommendations</h2>
          <div className="recommendations-grid">
            <div className="rec-item">
              <span className="rec-icon">📅</span>
              <h4>Frequency</h4>
              <p>Work out 3-4 times per week for optimal results</p>
            </div>
            <div className="rec-item">
              <span className="rec-icon">⏱️</span>
              <h4>Duration</h4>
              <p>Each session should last 45-60 minutes</p>
            </div>
            <div className="rec-item">
              <span className="rec-icon">😴</span>
              <h4>Recovery</h4>
              <p>Get 7-9 hours of sleep for muscle recovery</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AIGymTrainer

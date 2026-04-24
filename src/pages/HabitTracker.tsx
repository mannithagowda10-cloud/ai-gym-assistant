import { useState } from 'react'
import '../styles/pages.css'

function HabitTracker() {
  const [habits, setHabits] = useState([
    { id: 1, name: 'Morning Workout', completed: 5, total: 7, streak: 3 },
    { id: 2, name: 'Drink Water (2L)', completed: 6, total: 7, streak: 2 },
    { id: 3, name: 'Meditation', completed: 4, total: 7, streak: 1 },
    { id: 4, name: 'Track Meals', completed: 7, total: 7, streak: 7 },
    { id: 5, name: 'Sleep 8 Hours', completed: 5, total: 7, streak: 2 },
    { id: 6, name: 'Walk 10K Steps', completed: 6, total: 7, streak: 3 }
  ])

  const [newHabit, setNewHabit] = useState('')

  const toggleHabit = (id: number) => {
    setHabits(habits.map(habit =>
      habit.id === id
        ? { ...habit, completed: Math.min(habit.completed + 1, habit.total) }
        : habit
    ))
  }

  const addHabit = () => {
    if (newHabit.trim()) {
      setHabits([...habits, {
        id: Date.now(),
        name: newHabit,
        completed: 0,
        total: 7,
        streak: 0
      }])
      setNewHabit('')
    }
  }

  const deleteHabit = (id: number) => {
    setHabits(habits.filter(habit => habit.id !== id))
  }

  const getPercentage = (completed: number, total: number) => {
    return Math.round((completed / total) * 100)
  }

  const totalStats = habits.reduce((acc, habit) => ({
    completed: acc.completed + habit.completed,
    total: acc.total + habit.total,
    averageStreak: acc.averageStreak + habit.streak
  }), { completed: 0, total: 0, averageStreak: 0 })

  return (
    <main className="page tracker-page">
      <section className="section-header">
        <h1>📊 Habit Tracker</h1>
        <p>Build lasting habits and track your daily progress</p>
      </section>

      <section className="tracker-section">
        <div className="stats-overview">
          <div className="overview-card">
            <div className="stat-circle">
              <div className="stat-percent">{getPercentage(totalStats.completed, totalStats.total)}%</div>
              <div className="stat-desc">Completion Rate</div>
            </div>
          </div>
          <div className="overview-card">
            <div className="stat-circle">
              <div className="stat-percent">{habits.length}</div>
              <div className="stat-desc">Active Habits</div>
            </div>
          </div>
          <div className="overview-card">
            <div className="stat-circle">
              <div className="stat-percent">{Math.round(totalStats.averageStreak / habits.length)}</div>
              <div className="stat-desc">Avg Streak</div>
            </div>
          </div>
        </div>

        <div className="add-habit-container">
          <h2>Add New Habit</h2>
          <div className="input-group">
            <input
              type="text"
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addHabit()}
              placeholder="Enter a new habit..."
              className="habit-input"
            />
            <button onClick={addHabit} className="add-btn">Add Habit</button>
          </div>
        </div>

        <div className="habits-list">
          <h2>Your Habits</h2>
          {habits.map(habit => (
            <div key={habit.id} className="habit-item">
              <div className="habit-info">
                <div className="habit-name">
                  <h3>{habit.name}</h3>
                  <span className="streak-badge">🔥 {habit.streak} day streak</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${getPercentage(habit.completed, habit.total)}%` }}
                  ></div>
                </div>
                <div className="progress-text">
                  {habit.completed} of {habit.total} days completed
                </div>
              </div>
              <div className="habit-actions">
                <button 
                  className="toggle-btn"
                  onClick={() => toggleHabit(habit.id)}
                >
                  ✓ Mark
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => deleteHabit(habit.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="motivation-section">
          <h2>💪 Motivation Tips</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <span className="tip-icon">🎯</span>
              <h4>Set Clear Goals</h4>
              <p>Define specific, measurable goals for each habit</p>
            </div>
            <div className="tip-card">
              <span className="tip-icon">📱</span>
              <h4>Daily Reminders</h4>
              <p>Set notifications to keep habits top-of-mind</p>
            </div>
            <div className="tip-card">
              <span className="tip-icon">👥</span>
              <h4>Find Accountability</h4>
              <p>Share your goals with friends or a community</p>
            </div>
            <div className="tip-card">
              <span className="tip-icon">🎁</span>
              <h4>Reward Yourself</h4>
              <p>Celebrate milestones and maintain motivation</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HabitTracker

import '../styles/pages.css'

function Home() {
  return (
    <main className="page home-page">
      <section className="hero-section">
        <h1 className="hero-title">Welcome to AI Gym & Fitness Assistant</h1>
        <p className="hero-subtitle">Your personal AI-powered fitness companion</p>
        <div className="hero-description">
          <p>Transform your fitness journey with personalized workouts, nutrition guidance, and habit tracking.</p>
        </div>
      </section>

      <section className="features-section">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🏋️</div>
            <h3>AI Gym Trainer</h3>
            <p>Get personalized workout plans tailored to your fitness level and goals. Our AI analyzes your progress and adapts your training.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🥗</div>
            <h3>AI Dietician</h3>
            <p>Receive customized meal plans and nutrition advice. Track your calories and macros with intelligent recommendations.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Habit Tracker</h3>
            <p>Build lasting habits with our smart tracking system. Monitor your daily progress and stay motivated.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Progress Analytics</h3>
            <p>Visualize your fitness journey with detailed analytics. Track improvements over time and celebrate your achievements.</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-item">
          <div className="stat-number">1000+</div>
          <div className="stat-label">Active Users</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">500+</div>
          <div className="stat-label">Workouts</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">10K+</div>
          <div className="stat-label">Meals</div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Your Fitness Journey?</h2>
        <p>Get started with your personalized AI-powered fitness assistant today.</p>
      </section>
    </main>
  )
}

export default Home

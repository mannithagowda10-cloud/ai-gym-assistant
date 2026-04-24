import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import '../styles/pages.css'

interface WeeklyData {
  day: string
  score: number
}

function PoseAnalyzer() {
  const currentScore = 87
  const weeklyData: WeeklyData[] = [
    { day: 'Mon', score: 72 },
    { day: 'Tue', score: 75 },
    { day: 'Wed', score: 80 },
    { day: 'Thu', score: 82 },
    { day: 'Fri', score: 85 },
    { day: 'Sat', score: 87 },
    { day: 'Sun', score: 83 }
  ]

  const maxScore = 100
  const improvement = 15

  return (
    <main className="page pose-page">
      <section className="section-header">
        <h1>📸 Pose Analyzer</h1>
        <p>Real-time form analysis powered by AI vision</p>
      </section>

      <section className="pose-section">
        <div className="pose-content">
          <div className="current-score-section">
            <div className="score-display">
              <div className="score-circle">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="55" className="score-bg-circle" />
                  <circle 
                    cx="60" 
                    cy="60" 
                    r="55" 
                    className="score-progress-circle"
                    style={{
                      strokeDasharray: `${(currentScore / maxScore) * 2 * Math.PI * 55} ${2 * Math.PI * 55}`
                    }}
                  />
                </svg>
                <div className="score-text">
                  <div className="score-number">{currentScore}</div>
                  <div className="score-label">/ 100</div>
                </div>
              </div>
              <div className="score-info">
                <h3>Current Session Score</h3>
                <p className="score-feedback">Excellent form! Keep it up!</p>
                <div className="improvement-badge">
                  <span className="improvement-icon">📈</span>
                  <span>+{improvement}% improvement this week</span>
                </div>
              </div>
            </div>
          </div>

          <div className="weekly-chart-section">
            <h2>Weekly Progress</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis 
                  dataKey="day" 
                  stroke="var(--text-secondary)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--text-secondary)"
                  fontSize={12}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--dark-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Bar 
                  dataKey="score" 
                  fill="var(--accent-green)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="pose-metrics">
          <h2>Form Analysis</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">🎯</span>
                <h4>Alignment</h4>
              </div>
              <div className="metric-score">92%</div>
              <p className="metric-desc">Spine alignment excellent</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">⚖️</span>
                <h4>Balance</h4>
              </div>
              <div className="metric-score">85%</div>
              <p className="metric-desc">Weight distribution even</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">💪</span>
                <h4>Stability</h4>
              </div>
              <div className="metric-score">88%</div>
              <p className="metric-desc">Core engagement strong</p>
            </div>

            <div className="metric-card">
              <div className="metric-header">
                <span className="metric-icon">📐</span>
                <h4>Range of Motion</h4>
              </div>
              <div className="metric-score">79%</div>
              <p className="metric-desc">Full movement achieved</p>
            </div>
          </div>
        </div>

        <div className="pose-recommendations">
          <h2>💡 Form Tips</h2>
          <div className="tips-list">
            <div className="tip">
              <span className="tip-number">1</span>
              <div className="tip-content">
                <h4>Maintain Neutral Spine</h4>
                <p>Keep your back straight and avoid excessive arching. Imagine a string pulling from your head.</p>
              </div>
            </div>
            <div className="tip">
              <span className="tip-number">2</span>
              <div className="tip-content">
                <h4>Engage Your Core</h4>
                <p>Tighten your abdominal muscles throughout the movement to protect your lower back.</p>
              </div>
            </div>
            <div className="tip">
              <span className="tip-number">3</span>
              <div className="tip-content">
                <h4>Control the Movement</h4>
                <p>Move slowly and deliberately. Avoid bouncing or jerky motions for maximum effectiveness.</p>
              </div>
            </div>
            <div className="tip">
              <span className="tip-number">4</span>
              <div className="tip-content">
                <h4>Breathe Properly</h4>
                <p>Exhale during the exertion phase and inhale during the relaxation phase of the movement.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default PoseAnalyzer

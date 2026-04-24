import { Link } from 'react-router-dom'
import '../styles/Navigation.css'

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">💪</span>
          AI Gym Assistant
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item dropdown">
            <Link to="/gym-trainer" className="nav-link">AI Gym Trainer</Link>
          </li>
          <li className="nav-item dropdown">
            <Link to="/dietician" className="nav-link">AI Dietician</Link>
          </li>
          <li className="nav-item dropdown">
            <Link to="/habit-tracker" className="nav-link">Habit Tracker</Link>
          </li>
          <li className="nav-item dropdown">
            <button className="nav-link dropdown-toggle">Smart Features ▼</button>
            <div className="dropdown-menu">
              <Link to="/smart-gym" className="dropdown-item">Smart Gym Assistant</Link>
              <Link to="/gym-buddy" className="dropdown-item">Virtual Gym Buddy</Link>
              <Link to="/pose-analyzer" className="dropdown-item">Pose Analyzer</Link>
              <Link to="/gym-recommender" className="dropdown-item">Gym Recommender</Link>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation

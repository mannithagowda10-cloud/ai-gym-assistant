import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import AIGymTrainer from './pages/AIGymTrainer'
import AIDietician from './pages/AIDietician'
import HabitTracker from './pages/HabitTracker'
import SmartGymAssistant from './pages/SmartGymAssistant'
import VirtualGymBuddy from './pages/VirtualGymBuddy'
import PoseAnalyzer from './pages/PoseAnalyzer'
import GymRecommender from './pages/GymRecommender'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gym-trainer" element={<AIGymTrainer />} />
          <Route path="/dietician" element={<AIDietician />} />
          <Route path="/habit-tracker" element={<HabitTracker />} />
          <Route path="/smart-gym" element={<SmartGymAssistant />} />
          <Route path="/gym-buddy" element={<VirtualGymBuddy />} />
          <Route path="/pose-analyzer" element={<PoseAnalyzer />} />
          <Route path="/gym-recommender" element={<GymRecommender />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

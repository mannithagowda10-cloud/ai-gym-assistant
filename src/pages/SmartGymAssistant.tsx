import { useState } from 'react'
import '../styles/pages.css'

interface Equipment {
  id: number
  name: string
  status: 'available' | 'in-use' | 'maintenance'
  temperature: number
  power: number
  lastMaintenance: string
}

function SmartGymAssistant() {
  const [equipment, setEquipment] = useState<Equipment[]>([
    { id: 1, name: 'Treadmill 1', status: 'available', temperature: 42, power: 0, lastMaintenance: '2024-04-15' },
    { id: 2, name: 'Treadmill 2', status: 'in-use', temperature: 65, power: 85, lastMaintenance: '2024-03-20' },
    { id: 3, name: 'Bench Press', status: 'available', temperature: 38, power: 0, lastMaintenance: '2024-04-10' },
    { id: 4, name: 'Leg Press', status: 'in-use', temperature: 55, power: 92, lastMaintenance: '2024-02-28' },
    { id: 5, name: 'Cable Machine', status: 'maintenance', temperature: 45, power: 0, lastMaintenance: '2024-04-23' },
    { id: 6, name: 'Dumbbell Rack', status: 'available', temperature: 35, power: 0, lastMaintenance: '2024-04-20' }
  ])

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'available': return 'status-available'
      case 'in-use': return 'status-inuse'
      case 'maintenance': return 'status-maintenance'
      default: return ''
    }
  }

  const availableCount = equipment.filter(e => e.status === 'available').length
  const inUseCount = equipment.filter(e => e.status === 'in-use').length
  const maintenanceCount = equipment.filter(e => e.status === 'maintenance').length

  return (
    <main className="page smart-gym-page">
      <section className="section-header">
        <h1>⚙️ Smart Gym Assistant</h1>
        <p>IoT-powered equipment monitoring and gym analytics</p>
      </section>

      <section className="smart-gym-section">
        <div className="gym-stats">
          <div className="gym-stat-card available">
            <div className="stat-icon">✓</div>
            <div className="stat-details">
              <div className="stat-number">{availableCount}</div>
              <div className="stat-label">Available</div>
            </div>
          </div>
          <div className="gym-stat-card inuse">
            <div className="stat-icon">▶</div>
            <div className="stat-details">
              <div className="stat-number">{inUseCount}</div>
              <div className="stat-label">In Use</div>
            </div>
          </div>
          <div className="gym-stat-card maintenance">
            <div className="stat-icon">⚠</div>
            <div className="stat-details">
              <div className="stat-number">{maintenanceCount}</div>
              <div className="stat-label">Maintenance</div>
            </div>
          </div>
        </div>

        <div className="equipment-section">
          <h2>Equipment Status</h2>
          <div className="equipment-grid">
            {equipment.map(item => (
              <div key={item.id} className={`equipment-card ${getStatusColor(item.status)}`}>
                <div className="equipment-header">
                  <h3>{item.name}</h3>
                  <span className={`status-badge ${item.status}`}>{item.status.replace('-', ' ')}</span>
                </div>
                
                <div className="equipment-metrics">
                  <div className="metric">
                    <span className="metric-label">Temperature</span>
                    <div className="metric-bar">
                      <div 
                        className="metric-fill temp" 
                        style={{ width: `${(item.temperature / 100) * 100}%` }}
                      ></div>
                    </div>
                    <span className="metric-value">{item.temperature}°C</span>
                  </div>

                  <div className="metric">
                    <span className="metric-label">Power Usage</span>
                    <div className="metric-bar">
                      <div 
                        className="metric-fill power" 
                        style={{ width: `${item.power}%` }}
                      ></div>
                    </div>
                    <span className="metric-value">{item.power}%</span>
                  </div>
                </div>

                <div className="equipment-footer">
                  <small>Last service: {item.lastMaintenance}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gym-insights">
          <h2>💡 Gym Insights</h2>
          <div className="insights-grid">
            <div className="insight-card">
              <span className="insight-icon">📊</span>
              <h4>Peak Hours</h4>
              <p>Most equipment in use between 6-8 PM</p>
            </div>
            <div className="insight-card">
              <span className="insight-icon">🔧</span>
              <h4>Maintenance Alert</h4>
              <p>Cable Machine requires service</p>
            </div>
            <div className="insight-card">
              <span className="insight-icon">⚡</span>
              <h4>Energy Usage</h4>
              <p>Current power draw: 177W</p>
            </div>
            <div className="insight-card">
              <span className="insight-icon">📈</span>
              <h4>Utilization</h4>
              <p>Gym at 50% capacity right now</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default SmartGymAssistant

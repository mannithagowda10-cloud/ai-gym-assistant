import { useState } from 'react'
import '../styles/pages.css'

interface Gym {
  id: number
  name: string
  distance: number
  rating: number
  reviews: number
  amenities: string[]
  price: string
  hours: string
  image: string
}

function GymRecommender() {
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [selectedPrice, setSelectedPrice] = useState('all')
  const [selectedDistance, setSelectedDistance] = useState(25)

  const allAmenities = ['Cardio', 'Weights', 'Classes', 'Pool', 'Sauna', 'Parking', 'WiFi', 'Childcare']

  const gyms: Gym[] = [
    {
      id: 1,
      name: 'FitZone Pro',
      distance: 0.5,
      rating: 4.8,
      reviews: 324,
      amenities: ['Cardio', 'Weights', 'Classes', 'Sauna'],
      price: '$$',
      hours: '6 AM - 10 PM',
      image: '🏢'
    },
    {
      id: 2,
      name: 'PowerLift Gym',
      distance: 1.2,
      rating: 4.6,
      reviews: 218,
      amenities: ['Weights', 'Cardio', 'WiFi', 'Parking'],
      price: '$',
      hours: '24/7',
      image: '💪'
    },
    {
      id: 3,
      name: 'Aqua Fitness Center',
      distance: 1.8,
      rating: 4.7,
      reviews: 156,
      amenities: ['Pool', 'Classes', 'Sauna', 'Childcare'],
      price: '$$$',
      hours: '7 AM - 9 PM',
      image: '🏊'
    },
    {
      id: 4,
      name: 'Core Fitness Elite',
      distance: 2.1,
      rating: 4.5,
      reviews: 289,
      amenities: ['Weights', 'Cardio', 'Classes', 'WiFi'],
      price: '$$',
      hours: '6 AM - 11 PM',
      image: '⚡'
    },
    {
      id: 5,
      name: 'Community Gym',
      distance: 0.8,
      rating: 4.3,
      reviews: 142,
      amenities: ['Cardio', 'Weights', 'Parking'],
      price: '$',
      hours: '6 AM - 9 PM',
      image: '🏠'
    },
    {
      id: 6,
      name: 'Premium Sports Club',
      distance: 3.5,
      rating: 4.9,
      reviews: 421,
      amenities: ['Weights', 'Pool', 'Sauna', 'Classes', 'WiFi'],
      price: '$$$',
      hours: '6 AM - 10 PM',
      image: '🌟'
    }
  ]

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    )
  }

  const filteredGyms = gyms.filter(gym => {
    // Filter by distance
    if (gym.distance > selectedDistance) return false

    // Filter by price
    if (selectedPrice !== 'all') {
      if (selectedPrice === 'budget' && gym.price !== '$') return false
      if (selectedPrice === 'moderate' && gym.price !== '$$') return false
      if (selectedPrice === 'premium' && gym.price !== '$$$') return false
    }

    // Filter by amenities
    if (selectedAmenities.length > 0) {
      return selectedAmenities.every(amenity =>
        gym.amenities.includes(amenity)
      )
    }

    return true
  })

  return (
    <main className="page recommender-page">
      <section className="section-header">
        <h1>🏋️ Gym Recommender</h1>
        <p>Find the perfect gym near you with smart recommendations</p>
      </section>

      <section className="recommender-section">
        <div className="filters-container">
          <h2>Filters</h2>

          <div className="filter-group">
            <label>Distance: {selectedDistance} km</label>
            <input
              type="range"
              min="1"
              max="25"
              value={selectedDistance}
              onChange={(e) => setSelectedDistance(Number(e.target.value))}
              className="distance-slider"
            />
            <div className="distance-labels">
              <span>1 km</span>
              <span>25 km</span>
            </div>
          </div>

          <div className="filter-group">
            <label>Price Range</label>
            <div className="price-options">
              {['all', 'budget', 'moderate', 'premium'].map(option => (
                <label key={option} className="radio-label">
                  <input
                    type="radio"
                    name="price"
                    value={option}
                    checked={selectedPrice === option}
                    onChange={(e) => setSelectedPrice(e.target.value)}
                  />
                  <span>
                    {option === 'all' && 'All Prices'}
                    {option === 'budget' && 'Budget ($)'}
                    {option === 'moderate' && 'Moderate ($$)'}
                    {option === 'premium' && 'Premium ($$$)'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Amenities</label>
            <div className="amenities-grid">
              {allAmenities.map(amenity => (
                <button
                  key={amenity}
                  className={`amenity-btn ${selectedAmenities.includes(amenity) ? 'active' : ''}`}
                  onClick={() => toggleAmenity(amenity)}
                >
                  {amenity}
                </button>
              ))}
            </div>
          </div>

          <div className="results-count">
            <p>Found {filteredGyms.length} gym{filteredGyms.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        <div className="gyms-list">
          {filteredGyms.length > 0 ? (
            filteredGyms.map(gym => (
              <div key={gym.id} className="gym-card">
                <div className="gym-card-header">
                  <div className="gym-image">{gym.image}</div>
                  <div className="gym-title-info">
                    <h3>{gym.name}</h3>
                    <div className="gym-rating">
                      <span className="stars">{'★'.repeat(Math.floor(gym.rating))}</span>
                      <span className="rating-number">{gym.rating}</span>
                      <span className="reviews">({gym.reviews} reviews)</span>
                    </div>
                  </div>
                  <div className="gym-price">{gym.price}</div>
                </div>

                <div className="gym-details">
                  <div className="detail">
                    <span className="detail-icon">📍</span>
                    <span>{gym.distance} km away</span>
                  </div>
                  <div className="detail">
                    <span className="detail-icon">🕐</span>
                    <span>{gym.hours}</span>
                  </div>
                </div>

                <div className="gym-amenities">
                  {gym.amenities.map(amenity => (
                    <span key={amenity} className="amenity-tag">
                      {amenity}
                    </span>
                  ))}
                </div>

                <button className="view-btn">View Details →</button>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No gyms found matching your criteria.</p>
              <p>Try adjusting your filters!</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default GymRecommender

import { useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import BrainRental from './components/BrainRental'
import EmergencySmartMode from './components/EmergencySmartMode'
import ExplainLikeImFive from './components/ExplainLikeImFive'
import FakeConfidence from './components/FakeConfidence'
import IQBooster from './components/IQBooster'
import Footer from './components/Footer'

function App() {
  const [isRented, setIsRented] = useState(false)
  const [rentalReason, setRentalReason] = useState('')
  const [timeLeft, setTimeLeft] = useState(600)

  return (
    <div className="app">
      {/* Floating background particles */}
      <div className="bg-particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
            }}
          />
        ))}
      </div>

      <Hero />
      
      <BrainRental 
        isRented={isRented}
        setIsRented={setIsRented}
        rentalReason={rentalReason}
        setRentalReason={setRentalReason}
        timeLeft={timeLeft}
        setTimeLeft={setTimeLeft}
      />

      {isRented && (
        <div className="features-section" id="features">
          <h2 className="section-title">
            <span className="emoji-bounce">⚡</span> Your Rented Brain Powers
          </h2>
          <p className="section-subtitle">Use them wisely... you only have 10 minutes 😬</p>
          
          <div className="features-grid">
            <EmergencySmartMode />
            <ExplainLikeImFive />
            <FakeConfidence />
            <IQBooster />
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default App

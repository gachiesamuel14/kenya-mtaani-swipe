import { useState, useEffect } from 'react'
import './index.css'

const sampleProfiles = [
  {
    id: 1,
    name: 'Amina',
    age: 25,
    county: 'Nairobi',
    tribe: 'Kikuyu',
    bio: 'Love hiking and Sheng vibes. Looking for someone genuine.',
    interests: ['Music', 'Travel', 'Food'],
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    distance: '2.5 km'
  },
  {
    id: 2,
    name: 'Brian',
    age: 28,
    county: 'Mombasa',
    tribe: 'Luo',
    bio: 'Beach lover, professional in tourism. Student mode sometimes.',
    interests: ['Beach', 'Business', 'Sports'],
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    distance: '5 km'
  },
  {
    id: 3,
    name: 'Faith',
    age: 23,
    county: 'Kisumu',
    tribe: 'Luhya',
    bio: 'Church mode on Sundays. Love cooking and comedy.',
    interests: ['Cooking', 'Church', 'Movies'],
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    distance: '1.2 km'
  },
  {
    id: 4,
    name: 'Kevin',
    age: 30,
    county: 'Kiambu',
    tribe: 'Kalenjin',
    bio: 'Tech guy, into fitness and local politics discussions.',
    interests: ['Tech', 'Fitness', 'Reading'],
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    distance: '8 km'
  }
]

function App() {
  const [profiles, setProfiles] = useState(sampleProfiles)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [location, setLocation] = useState(null)
  const [filterCounty, setFilterCounty] = useState('All')

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setLocation({ lat: -1.286389, lng: 36.817223 }) // Nairobi fallback
      )
    }
  }, [])

  const currentProfile = profiles[currentIndex]

  const handleSwipe = (liked) => {
    if (liked) {
      alert(`Matched with ${currentProfile.name}! (Demo)`) 
    }
    setCurrentIndex((prev) => (prev + 1) % profiles.length)
  }

  const filtered = filterCounty === 'All' ? profiles : profiles.filter(p => p.county === filterCounty)

  return (
    <div className="app">
      <header>
        <h1>Kenya Mtaani Swipe</h1>
        <p>Location-based matchmaking for Kenya 🇰🇪</p>
        {location && <small>Your location: {location.lat.toFixed(2)}, {location.lng.toFixed(2)}</small>}
      </header>

      <div className="filters">
        <select value={filterCounty} onChange={(e) => setFilterCounty(e.target.value)}>
          <option>All</option>
          <option>Nairobi</option>
          <option>Mombasa</option>
          <option>Kisumu</option>
          <option>Kiambu</option>
        </select>
      </div>

      {currentProfile ? (
        <div className="card">
          <img src={currentProfile.photo} alt={currentProfile.name} />
          <div className="card-info">
            <h2>{currentProfile.name}, {currentProfile.age}</h2>
            <p>{currentProfile.county} • {currentProfile.tribe} • {currentProfile.distance}</p>
            <p>{currentProfile.bio}</p>
            <p>Interests: {currentProfile.interests.join(', ')}</p>
          </div>
        </div>
      ) : (
        <p>No more profiles nearby. Try changing filters!</p>
      )}

      <div className="buttons">
        <button className="pass" onClick={() => handleSwipe(false)}>✕</button>
        <button className="like" onClick={() => handleSwipe(true)}>❤</button>
      </div>

      <footer style={{textAlign: 'center', marginTop: '40px', opacity: 0.7}}>
        <p>Demo version. Full features: auth, real chat, photo upload, M-Pesa premium coming soon.</p>
        <p>Built for Kenyans by Kenyans. Sheng, church mode, student mode supported.</p>
      </footer>
    </div>
  )
}

export default App
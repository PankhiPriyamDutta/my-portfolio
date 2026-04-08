import { useState } from 'react'

const API_KEY = 'be9a66e881935e3f1e932f88b5ee8b93'

function Weather() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchWeather = async () => {
    if (!city.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      if (!res.ok) throw new Error('City not found')
      const data = await res.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page weather-page">
      <h1>Weather App</h1>
      <div className="weather-search">
        <input
          className="weather-input"
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={e => setCity(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && fetchWeather()}
        />
        <button className="btn-primary" onClick={fetchWeather}>
          Search
        </button>
      </div>
      {loading && <p>Fetching weather...</p>}
      {error && <p className="error-text">{error}</p>}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <div className="weather-temp">{Math.round(weather.main.temp)}°C</div>
          <p className="weather-desc">{weather.weather[0].description}</p>
          <div className="weather-details">
            <div><strong>Humidity</strong><span>{weather.main.humidity}%</span></div>
            <div><strong>Wind</strong><span>{weather.wind.speed} m/s</span></div>
            <div><strong>Feels like</strong><span>{Math.round(weather.main.feels_like)}°C</span></div>
          </div>
        </div>
      )}
    </div>
  )
}
export default Weather
import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

const Weather = ({ country }) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    const [latitude, longitude] = country.capitalInfo.latlng

    weatherService
      .getWeather(latitude, longitude)
      .then(data => {
        setWeather(data)
      })
  }, [country])

  if (!weather) {
    return null
  }

  return (
    <div>
      <h2>Weather in {country.capital[0]}</h2>
      <p>Temperature {weather.temperature_2m} Celsius</p>
      <p>Wind {weather.wind_speed_10m} m/s</p>
    </div>
  )
}

export default Weather

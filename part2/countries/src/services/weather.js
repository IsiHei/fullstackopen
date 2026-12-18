import axios from 'axios'
// this weather api does not need an api key
const baseUrl = 'https://api.open-meteo.com/v1/forecast'

const getWeather = (latitude, longitude) => {
  const request = axios.get(
    `${baseUrl}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&wind_speed_unit=ms`
  )
  return request.then(response => response.data.current)
}

export default { getWeather }

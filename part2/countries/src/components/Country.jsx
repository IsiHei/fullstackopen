import Weather from './Weather'

const Country = ({ country }) => {
  // a few places like Antarctica have no capital or languages
  const capital = country.capital || []
  const languages = country.languages || {}

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>Capital {capital.join(', ')}</div>
      <div>Area {country.area}</div>
      <h2>Languages</h2>
      <ul>
        {Object.values(languages).map(language =>
          <li key={language}>{language}</li>
        )}
      </ul>
      <img src={country.flags.png} alt={`flag of ${country.name.common}`} />
      {capital.length > 0 && <Weather key={country.cca3} country={country} />}
    </div>
  )
}

export default Country

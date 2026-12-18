import { useState, useEffect } from 'react'
import Countries from './components/Countries'
import countryService from './services/countries'

const App = () => {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    countryService
      .getAll()
      .then(allCountries => {
        setCountries(allCountries)
      })
  }, [])

  const countriesToShow = countries.filter(country =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div>
        find countries <input value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      {search && <Countries countries={countriesToShow} onShow={setSearch} />}
    </div>
  )
}

export default App

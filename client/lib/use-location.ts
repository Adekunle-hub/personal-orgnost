import { useMemo } from 'react'
import { Country, State, City } from 'country-state-city'

export function useLocations(countryCode?: string, stateCode?: string) {
  const countries = useMemo(() => {
    return Country.getAllCountries().map(country => ({
      value: country.isoCode,
      label: country.name,
    }))
  }, [])

  const states = useMemo(() => {
    if (!countryCode) return []
    return State.getStatesOfCountry(countryCode).map(state => ({
      value: state.isoCode,
      label: state.name,
    }))
  }, [countryCode])

  const cities = useMemo(() => {
    if (!countryCode || !stateCode) return []
    return City.getCitiesOfState(countryCode, stateCode).map(city => ({
      value: city.name,
      label: city.name,
    }))
  }, [countryCode, stateCode])

  return { countries, states, cities }
}
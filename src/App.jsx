
import { useState } from 'react';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import RegionFilter from './components/RegionFilter';
import CountryList from './components/CountryList';

import useCountries from './hooks/useCountries';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

  const { countries, loading, error } = useCountries();

  // Search and filter countries
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesRegion =
      selectedRegion === 'All' ||
      country.region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  return (
    <>
      <Header />

      <main className="container">
        <div className="search-section">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <RegionFilter
            selectedRegion={selectedRegion}
            onRegionChange={setSelectedRegion}
          />
        </div>

        <p className="country-count">
          {loading
            ? 'Loading countries...'
            : `${filteredCountries.length} countries found`}
        </p>

        {loading && (
          <p className="status-message">
            Loading countries...
          </p>
        )}

        {error && (
          <p className="status-message error">
            {error}
          </p>
        )}

        {!loading && !error && filteredCountries.length > 0 && (
          <CountryList countries={filteredCountries} />
        )}

        {!loading && !error && filteredCountries.length === 0 && (
          <p className="status-message">
            No countries found.
          </p>
        )}
      </main>
    </>
  );
}

export default App;

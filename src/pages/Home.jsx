
import { useState } from 'react';

import SearchBar from '../components/SearchBar';
import RegionFilter from '../components/RegionFilter';
import CountryList from '../components/CountryList';

function Home({ countries, loading, error }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');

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
  <main className="container">

    <section className="hero-section">
      <span className="hero-tag">
        🌍 DISCOVER THE WORLD
      </span>

      <h1>
        Explore the world, <br />
        <span>one country at a time.</span>
      </h1>

      <p>
        Discover countries, explore cultures, and learn
        about places around the world.
      </p>
    </section>

    <section className="search-section">
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <RegionFilter
        selectedRegion={selectedRegion}
        onRegionChange={setSelectedRegion}
      />
    </section>

    <div className="results-header">
      <div>
        <h2>Explore Countries</h2>
        <p>Find your next destination</p>
      </div>

      <span className="country-count">
        {loading
          ? 'Loading...'
          : `${filteredCountries.length} countries`}
      </span>
    </div>

    {loading && (
      <p className="status-message">Loading countries...</p>
    )}

    {error && (
      <p className="status-message error">{error}</p>
    )}

    {!loading && !error && filteredCountries.length > 0 && (
      <CountryList countries={filteredCountries} />
    )}

    {!loading && !error && filteredCountries.length === 0 && (
      <p className="status-message">No countries found.</p>
    )}

  </main>
);

}

export default Home;

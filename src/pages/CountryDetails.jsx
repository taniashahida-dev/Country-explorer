
import { Link, useParams } from 'react-router-dom';

function CountryDetails({ countries, loading }) {
  const { code } = useParams();

  if (loading) {
    return <p className="status-message">Loading country...</p>;
  }

  const country = countries.find(
    (item) => item.alpha3Code === code
  );

  if (!country) {
    return (
      <div className="not-found">
        <h2>Country not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const capital = Array.isArray(country.capital)
    ? country.capital.join(', ')
    : country.capital || 'N/A';

  return (
    <section className="details-page">
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>

      <div className="details-content">
        <img
          src={country.flags?.svg || country.flag}
          alt={`${country.name} flag`}
          className="details-flag"
        />

        <div className="details-info">
          <h1>{country.name}</h1>

          <div className="details-grid">
            <p>
              <strong>Official Name:</strong> {country.name}
            </p>

            <p>
              <strong>Capital:</strong> {capital}
            </p>

            <p>
              <strong>Population:</strong>{' '}
              {country.population.toLocaleString()}
            </p>

            <p>
              <strong>Region:</strong> {country.region}
            </p>

            <p>
              <strong>Alpha-2 Code:</strong>{' '}
              {country.alpha2Code || 'N/A'}
            </p>

            <p>
              <strong>Alpha-3 Code:</strong>{' '}
              {country.alpha3Code}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CountryDetails;

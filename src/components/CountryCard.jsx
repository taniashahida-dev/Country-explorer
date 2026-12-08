
import { Link } from 'react-router-dom';

function CountryCard({ country }) {
  return (
    <Link
      to={`/country/${country.alpha3Code}`}
      className="country-card-link"
    >
      <article className="country-card">
        <img
          src={country.flags?.svg || country.flag}
          alt={`${country.name} flag`}
          className="country-flag"
        />

        <div className="country-info">
          <h2>{country.name}</h2>

          <p>
            <strong>Population:</strong>{' '}
            {country.population.toLocaleString()}
          </p>

          <p>
            <strong>Region:</strong> {country.region}
          </p>

          <p>
            <strong>Capital:</strong>{' '}
            {Array.isArray(country.capital)
              ? country.capital.join(', ')
              : country.capital || 'N/A'}
          </p>
        </div>
      </article>
    </Link>
  );
}

export default CountryCard;

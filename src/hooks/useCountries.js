
import { useState, useEffect } from 'react';

function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCountries() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'https://countries.dev/countries?fields=name,capital,flag,flags,population,region,alpha2Code,alpha3Code',
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch countries.');
        }

        const data = await response.json();

        setCountries(data);

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCountries();

    return () => {
      controller.abort();
    };
  }, []);

  return { countries, loading, error };
}

export default useCountries;

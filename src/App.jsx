
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';

import Home from './pages/Home';
import CountryDetails from './pages/CountryDetails';
import NotFound from './pages/NotFound';

import useCountries from './hooks/useCountries';

function App() {
  const { countries, loading, error } = useCountries();

  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              countries={countries}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/country/:code"
          element={
            <CountryDetails
              countries={countries}
              loading={loading}
            />
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  );
}

export default App;

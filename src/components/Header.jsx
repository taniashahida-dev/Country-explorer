
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <span className="logo-icon">◈</span>
          <span>Where in the World?</span>
        </Link>

        <span className="header-label">
          Explore Countries
        </span>
      </div>
    </header>
  );
}

export default Header;


function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-box">
      <span className="search-icon">⌕</span>

      <input
  type="text"
  placeholder="Search for a country..."
  aria-label="Search countries"
  value={searchQuery}
  onChange={(e) => onSearchChange(e.target.value)}
/>
    </div>
  );
}

export default SearchBar;

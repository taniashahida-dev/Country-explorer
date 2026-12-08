
function RegionFilter({ selectedRegion, onRegionChange }) {
  return (
    <select
  className="region-filter"
  aria-label="Filter countries by region"
  value={selectedRegion}
  onChange={(e) => onRegionChange(e.target.value)}
>
      <option value="All">All Regions</option>
      <option value="Africa">Africa</option>
      <option value="Americas">Americas</option>
      <option value="Asia">Asia</option>
      <option value="Europe">Europe</option>
      <option value="Oceania">Oceania</option>
    </select>
  );
}

export default RegionFilter;

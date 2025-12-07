export default function SearchBar({ value, onChange }) {
  return (
    <div className="card">
      <div className="filters-title">Search</div>
      <div className="filter-group">
        <div className="filter-label">Customer / Phone</div>
        <input
          type="text"
          placeholder="Search by customer name or phone number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

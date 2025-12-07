export default function SortDropdown({ sortBy, sortOrder, onChange }) {
  const handleSortBy = (e) =>
    onChange({ sortBy: e.target.value, sortOrder });

  const handleOrder = (e) =>
    onChange({ sortBy, sortOrder: e.target.value });

  return (
    <div className="card sort-card">
      <div className="filters-title">Sort</div>
      <div className="sort-row">
        <label>Field</label>
        <select value={sortBy} onChange={handleSortBy}>
          <option value="date">Date (Newest First)</option>
          <option value="quantity">Quantity</option>
          <option value="customerName">Customer Name (A–Z)</option>
        </select>
      </div>
      <div className="sort-row">
        <label>Order</label>
        <select value={sortOrder} onChange={handleOrder}>
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>
    </div>
  );
}

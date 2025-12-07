export default function FiltersPanel({ filters, onChange, availableOptions }) {
  const update = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  const multi = (e, field) => {
    const values = Array.from(e.target.selectedOptions).map((o) => o.value);
    update(field, values);
  };

  return (
    <div className="card">
      <div className="filters-title">Filters</div>

      {/* Region */}
      <div className="filter-group">
        <div className="filter-label">Customer Region</div>
        <select
          multiple
          value={filters.regions}
          onChange={(e) => multi(e, "regions")}
          style={{ height: 80 }}
        >
          {availableOptions.regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Gender */}
      <div className="filter-group">
        <div className="filter-label">Gender</div>
        <select
          multiple
          value={filters.genders}
          onChange={(e) => multi(e, "genders")}
          style={{ height: 70 }}
        >
          {availableOptions.genders.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Product Category */}
      <div className="filter-group">
        <div className="filter-label">Product Category</div>
        <select
          multiple
          value={filters.productCategories}
          onChange={(e) => multi(e, "productCategories")}
          style={{ height: 80 }}
        >
          {availableOptions.productCategories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Payment Method */}
      <div className="filter-group">
        <div className="filter-label">Payment Method</div>
        <select
          multiple
          value={filters.paymentMethods}
          onChange={(e) => multi(e, "paymentMethods")}
          style={{ height: 80 }}
        >
          {availableOptions.paymentMethods.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default function SalesTable({ rows, loading }) {
  if (loading) {
    return (
      <div className="card table-card">
        <p>Loading data…</p>
      </div>
    );
  }

  if (!loading && rows.length === 0) {
    return (
      <div className="card table-card">
        <p>No records found. Adjust filters or search.</p>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Product</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Final Amount</th>
            <th>Payment</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.customerName}</td>
              <td>{r.phoneNumber}</td>
              <td>{r.customerRegion}</td>
              <td>{r.productName}</td>
              <td>{r.productCategory}</td>
              <td>{r.quantity}</td>
              <td>{r.finalAmount}</td>
              <td>
                <span className="badge">{r.paymentMethod}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

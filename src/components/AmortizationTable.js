export default function AmortizationTable({ loan, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>

      <div style={{ maxHeight: "300px", overflowY: "scroll" }}>
        <table className="table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Payment</th>
              <th>Principal</th>
              <th>Interest</th>
              <th>Balance</th>
            </tr>
          </thead>

          <tbody>
            {loan.schedule.map((row) => (
              <tr key={row.month}>
                <td>{row.month}</td>
                <td>${row.payment.toFixed(2)}</td>
                <td>${row.principal.toFixed(2)}</td>
                <td>${row.interest.toFixed(2)}</td>
                <td>${row.balance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export default function BalanceSummary({ income, expense, balance }) {
  return (
    <section className="summary-grid" aria-label="Balance Summary">
      <article className="summary-card balance-card">
        <span className="summary-label">Net Balance</span>
        <strong
          className={`summary-value ${balance < 0 ? "text-danger" : ""}`}
        >
          {formatCurrency(balance)}
        </strong>
      </article>

      <article className="summary-card income-card">
        <span className="summary-label">Total Income</span>
        <strong className="summary-value text-success">
          {formatCurrency(income)}
        </strong>
      </article>

      <article className="summary-card expense-card">
        <span className="summary-label">Total Expenses</span>
        <strong className="summary-value text-danger">
          {formatCurrency(expense)}
        </strong>
      </article>
    </section>
  );
}

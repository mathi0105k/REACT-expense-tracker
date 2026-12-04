import { useMemo } from "react";

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CategoryChart({ transactions }) {
  const chartData = useMemo(() => {
    const expenses = transactions.filter((tx) => tx.type === "expense");
    const totalExpense = expenses.reduce((sum, tx) => sum + tx.amount, 0);

    if (totalExpense === 0) {
      return [];
    }

    const byCategory = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {});

    return Object.entries(byCategory)
      .map(([category, total]) => ({
        category,
        total,
        percentage: Math.round((total / totalExpense) * 100),
      }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Expense by Category</h2>
      </div>

      {chartData.length === 0 ? (
        <p className="empty-state">No expense data to display.</p>
      ) : (
        <div className="chart-list">
          {chartData.map((item) => (
            <div key={item.category} className="chart-item">
              <div className="chart-label-row">
                <span className="chart-category">{item.category}</span>
                <span className="chart-meta">
                  {formatCurrency(item.total)} ({item.percentage}%)
                </span>
              </div>
              <div className="chart-track" aria-hidden="true">
                <div
                  className="chart-fill"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

import TransactionRow from "./TransactionRow.jsx";

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Transactions</h2>
        <span className="count-badge">{transactions.length}</span>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-state">
          No transactions match the selected filters.
        </p>
      ) : (
        <ul className="tx-list">
          {transactions.map((tx) => (
            <TransactionRow
              key={tx.id}
              transaction={tx}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

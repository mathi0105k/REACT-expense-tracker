function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export default function TransactionRow({ transaction, onEdit, onDelete }) {
  const { id, title, amount, type, category, date } = transaction;

  return (
    <li className="tx-row">
      <div className="tx-info">
        <div className="tx-title-line">
          <span className="tx-title">{title}</span>
          <span className={`category-pill ${type}`}>{category}</span>
        </div>
        <span className="tx-date">{date}</span>
      </div>

      <div className="tx-right">
        <span
          className={`tx-amount ${
            type === "income" ? "text-success" : "text-danger"
          }`}
        >
          {type === "income" ? "+" : "-"}
          {formatCurrency(amount)}
        </span>

        <div className="tx-actions">
          <button
            type="button"
            className="btn-icon"
            onClick={() => onEdit(transaction)}
            aria-label={`Edit ${title}`}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn-icon btn-icon-danger"
            onClick={() => onDelete(id)}
            aria-label={`Delete ${title}`}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}

import { useEffect, useState } from "react";

const EMPTY_FORM = {
  title: "",
  amount: "",
  type: "expense",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionForm({
  categories,
  editingTx,
  onSave,
  onCancelEdit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTx) {
      setForm({
        title: editingTx.title,
        amount: String(editingTx.amount),
        type: editingTx.type,
        category: editingTx.category,
        date: editingTx.date,
      });
      setErrors({});
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingTx]);

  function validate(values) {
    const nextErrors = {};
    if (!values.title.trim()) {
      nextErrors.title = "Title is required.";
    }
    const numericAmount = Number(values.amount);
    if (!values.amount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      nextErrors.amount = "Enter a valid amount greater than 0.";
    }
    if (!values.category) {
      nextErrors.category = "Select a category.";
    }
    if (!values.date) {
      nextErrors.date = "Date is required.";
    }
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
    });

    setForm(EMPTY_FORM);
    setErrors({});
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>{editingTx ? "Edit Transaction" : "Add Transaction"}</h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="tx-form">
        <div className="form-group">
          <label htmlFor="tx-title">Title</label>
          <input
            id="tx-title"
            name="title"
            type="text"
            placeholder="e.g. Bus pass"
            value={form.title}
            onChange={handleChange}
          />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tx-amount">Amount (₹)</label>
            <input
              id="tx-amount"
              name="amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="450"
              value={form.amount}
              onChange={handleChange}
            />
            {errors.amount && <p className="field-error">{errors.amount}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="tx-type">Type</label>
            <select
              id="tx-type"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="field-error">{errors.category}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="tx-date">Date</label>
            <input
              id="tx-date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
            {errors.date && <p className="field-error">{errors.date}</p>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingTx ? "Update Transaction" : "Add Transaction"}
          </button>
          {editingTx && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

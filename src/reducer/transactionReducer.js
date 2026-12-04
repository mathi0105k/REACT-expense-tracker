export const CATEGORIES = [
  "Salary",
  "Freelance",
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Health",
  "Entertainment",
  "Other",
];

export const INITIAL_TRANSACTIONS = [
  {
    id: crypto.randomUUID(),
    title: "Monthly Stipend",
    amount: 15000,
    type: "income",
    category: "Salary",
    date: "2026-12-01",
  },
  {
    id: crypto.randomUUID(),
    title: "Bus pass",
    amount: 450,
    type: "expense",
    category: "Travel",
    date: "2026-12-01",
  },
  {
    id: crypto.randomUUID(),
    title: "Groceries & Lunch",
    amount: 1250,
    type: "expense",
    category: "Food",
    date: "2026-12-02",
  },
  {
    id: crypto.randomUUID(),
    title: "Internet Bill",
    amount: 799,
    type: "expense",
    category: "Bills",
    date: "2026-12-03",
  },
];

export function transactionReducer(state, action) {
  switch (action.type) {
    case "add":
      return [action.payload, ...state];

    case "edit":
      return state.map((tx) =>
        tx.id === action.payload.id ? { ...tx, ...action.payload } : tx
      );

    case "delete":
      return state.filter((tx) => tx.id !== action.payload);

    default:
      return state;
  }
}

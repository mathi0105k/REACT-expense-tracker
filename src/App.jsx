import { useEffect, useMemo, useReducer, useState } from "react";
import BalanceSummary from "./components/BalanceSummary.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import Filters from "./components/Filters.jsx";
import TransactionList from "./components/TransactionList.jsx";
import CategoryChart from "./components/CategoryChart.jsx";
import {
  CATEGORIES,
  INITIAL_TRANSACTIONS,
  transactionReducer,
} from "./reducers/transactionReducer.js";

const STORAGE_KEY = "react_expense_tracker_transactions";

function loadInitialTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to sample transactions if localStorage data is invalid
  }
  return INITIAL_TRANSACTIONS;
}

export default function App() {
  const [transactions, dispatch] = useReducer(
    transactionReducer,
    undefined,
    loadInitialTransactions
  );

  const [editingTx, setEditingTx] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore storage quota errors
    }
  }, [transactions]);

  const availableMonths = useMemo(() => {
    const months = new Set(
      transactions.map((tx) => tx.date.slice(0, 7)).filter(Boolean)
    );
    return Array.from(months).sort().reverse();
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesMonth =
        selectedMonth === "all" || tx.date.startsWith(selectedMonth);
      const matchesCategory =
        selectedCategory === "all" || tx.category === selectedCategory;
      return matchesMonth && matchesCategory;
    });
  }, [transactions, selectedMonth, selectedCategory]);

  const summary = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, tx) => {
        if (tx.type === "income") {
          acc.income += tx.amount;
        } else {
          acc.expense += tx.amount;
        }
        acc.balance = acc.income - acc.expense;
        return acc;
      },
      { income: 0, expense: 0, balance: 0 }
    );
  }, [filteredTransactions]);

  function handleSaveTransaction(formData) {
    if (editingTx) {
      dispatch({
        type: "edit",
        payload: { ...formData, id: editingTx.id },
      });
      setEditingTx(null);
    } else {
      dispatch({
        type: "add",
        payload: {
          ...formData,
          id: crypto.randomUUID(),
        },
      });
    }
  }

  function handleDeleteTransaction(id) {
    dispatch({ type: "delete", payload: id });
    if (editingTx && editingTx.id === id) {
      setEditingTx(null);
    }
  }

  function handleClearFilters() {
    setSelectedMonth("all");
    setSelectedCategory("all");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Expense Tracker</h1>
          <p className="subtitle">
            Record income and expenses, filter by month or category, and track
            your spending.
          </p>
        </div>
      </header>

      <main className="app-main">
        <BalanceSummary
          income={summary.income}
          expense={summary.expense}
          balance={summary.balance}
        />

        <div className="dashboard-grid">
          <section className="left-column">
            <TransactionForm
              categories={CATEGORIES}
              editingTx={editingTx}
              onSave={handleSaveTransaction}
              onCancelEdit={() => setEditingTx(null)}
            />
            <CategoryChart transactions={filteredTransactions} />
          </section>

          <section className="right-column">
            <Filters
              months={availableMonths}
              categories={CATEGORIES}
              selectedMonth={selectedMonth}
              selectedCategory={selectedCategory}
              onMonthChange={setSelectedMonth}
              onCategoryChange={setSelectedCategory}
              onClearFilters={handleClearFilters}
            />
            <TransactionList
              transactions={filteredTransactions}
              onEdit={setEditingTx}
              onDelete={handleDeleteTransaction}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

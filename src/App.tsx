import { useState, useEffect } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { Transaction, FilterType } from "./types";
import SummaryCards from "./components/SummaryCards";
import Filters from "./components/Filters";
import TransactionForm from "./components/transactions/TransactionForm";
import TransactionList from "./components/transactions/TransactionList";
import MonthlyIncomeExpenseChart from "./components/charts/MonthlyIncomeExpenseChart";
import SpendingByCategoryChart from "./components/charts/SpendingByCategoryChart";
import "./App.css";

const CATEGORIES = ["Food", "Transport", "Housing", "Entertainment", "Health", "Salary", "Other"];

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>("transactions", []);
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const toggleDarkMode = (): void => {
    const next = !darkMode;
    setDarkMode(next);
    document.body.classList.toggle("dark", next);
    localStorage.setItem("darkMode", String(next));
  };

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, []);

  const handleAdd = (transaction: Transaction): void => {
    setTransactions([...transactions, transaction]);
  };

  const handleDelete = (id: string): void => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const handleClearAll = (): void => {
    if (window.confirm("Are you sure you want to delete all transactions? This cannot be undone.")) {
    setTransactions([]);
    }
  };

  const filtered = transactions.filter((t) => {
    const typeMatch = filterType === "all" || t.type === filterType;
    const categoryMatch = filterCategory === "all" || t.category === filterCategory;
    return typeMatch && categoryMatch;
  });

  return (
    <div className="container">

      {/* Header */}
      <div className="pageHeader">
        <h1>SpendWise</h1>
        <button className="btn btnSecondary" onClick={toggleDarkMode} type="button">
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Summary Cards */}
      <SummaryCards transactions={transactions} />

      {/* Add Transaction Form */}
      <div className="formPanel">
        <h2 className="sectionTitle">Add Transaction</h2>
        <TransactionForm onAdd={handleAdd} categories={CATEGORIES} />
      </div>

      {/* Filters */}
      <div className="panel">
        <Filters
          filterType={filterType}
          setFilterType={setFilterType}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          categories={CATEGORIES}
        />
      </div>

      {/* Charts */}
      <div className="chartsRow">
        <div className="panel">
          <h2>Spending by Category</h2>
          <SpendingByCategoryChart transactions={filtered} />
        </div>
        <div className="panel">
          <h2>Monthly Overview</h2>
          <MonthlyIncomeExpenseChart transactions={filtered} />
        </div>
      </div>

      {/* Transaction List */}
      <div className="transactionsPanel">
        <div className="transactionsHeader">
          <h2 className="sectionTitle">Transactions</h2>
          <button className="btn btnSecondary" onClick={handleClearAll} type="button">
            Clear All
          </button>
        </div>
        <TransactionList transactions={filtered} onDelete={handleDelete} />
      </div>

    </div>
  );
}
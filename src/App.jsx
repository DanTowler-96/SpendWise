import "./App.css";
import { useState, useEffect } from "react";

import SummaryCards from "./components/SummaryCards";
import TransactionList from "./components/transactions/TransactionList";
import TransactionForm from "./components/transactions/TransactionForm";
import SpendingByCategoryChart from "./components/charts/SpendingByCategoryChart";
import MonthlyIncomeExpenseChart from "./components/charts/MonthlyIncomeExpenseChart";
import Filters from "./components/Filters";
import useLocalStorage from "./hooks/useLocalStorage";

// root component for the SpendWise dashboard
// owns all application state (transactions,filters, darkmode)
// passes derived data (filtered transactions, totals) down to child components
export default function App() {
  // transactions are persisted to localStorage so they survive page refreshes
  const [transactions, setTransactions] = useLocalStorage("transactions", []);
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  // read the persisted dark mode preference on first render
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  // tracks the ID of most recently added transaction to trigger highlight animation
  const [newTransactionId, setNewTransactionId] = useState(null);

  function handleAddTransaction(newTransaction) {
    setTransactions((prev) => [newTransaction, ...prev]);
    setNewTransactionId(newTransaction.id);

    // clear the highlight after 600ms, matches the CSS animation duration in TransactionItem
    setTimeout(() => {
      setNewTransactionId(null);
    }, 600);
  }

  // uses functional update so we always filter against latest state
  function handleDeleteTransaction(id) {
    setTransactions((prev) => prev.filter((x) => x.id !== id));
  }

  function handleClearTransactions() {
    // guard against accidental deletion, transactions cannot be recovered
    const confirmClear = window.confirm(
      "Are you sure you want to delete all transactions?"
    );

    if (confirmClear) {
      setTransactions([]);
    }
  }

  // derive available categories from filtered transactions so the category dropdown stay in sync when the type filter changes
  const categories = Array.from(
    new Set(
      transactions
        .filter((t) => (filterType === "all" ? true : t.type === filterType))
        .map((t) => t.category)
    )
  ).sort();

  // single source of truth for all child components, charts and lists all read from here
  const filteredTransactions = transactions.filter((t) => {
    const typeMatches = filterType === "all" ? true : t.type === filterType;
    const categoryMatches = 
      filterCategory === "all" ? true : t.category === filterCategory;

    return typeMatches && categoryMatches;  
  });

  const totalIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
    
  const balance = totalIncome - totalExpenses;

  // chart colours adapt to dark/light mode to maintain contrast and readability
  const chartTextColor = darkMode ? "#f9fafb" : "#374151";
  const chartGridColor = darkMode ? "#374151" : "#e5e7eb";
  const chartTooltipBg = darkMode ? "#1f2937" : "#ffffff";
  const chartTooltipBorder = darkMode ? "#4b5563" : "#e5e7eb";

  // if selected category no longer exists after type filter change, reset it to avoid showing empty list with stale filter applied
  useEffect(() => {
    if (filterCategory !== "all" && !categories.includes(filterCategory)) {
      setFilterCategory("all");
    }
  }, [categories, filterCategory]);

  // apply the dark class to <body> so global CSS variables take effect and persist the preference so it survives a page refresh
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }

    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);
  
  return (
    <div className="container">
      <div className="pageHeader">
        <h1 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img src="/spendwise-logo.svg" alt="Spendwise logo" width="60" height="60" />
          Spendwise
        </h1>

        <button
          className="btn btnSecondary"
          onClick={() => setDarkMode((prev) => !prev)}
          type="button"
        >
          {darkMode ? "Light mode" : "Dark mode"}  
        </button>
      </div>    

      <SummaryCards
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />
      
      <div className="dashboardLayout">
        <div className="dashboardMain">
          <Filters
            filterType={filterType}
            setFilterType={setFilterType}
            filterCategory={filterCategory}
            setFilterCategory={setFilterCategory}
            categories={categories}
          />  

          <SpendingByCategoryChart
            transactions={filteredTransactions}
            chartTextColor={chartTextColor}
            chartTooltipBg={chartTooltipBg}
            chartTooltipBorder={chartTooltipBorder}
          />  

          <MonthlyIncomeExpenseChart
            transactions={filteredTransactions}
            chartTextColor={chartTextColor}
            chartGridColor={chartGridColor}
            chartTooltipBg={chartTooltipBg}
            chartTooltipBorder={chartTooltipBorder}
          />  
          
          <div className="transactionsPanel">
            <div className="transactionsHeader">
              <h2 className="sectionTitle">Transactions</h2>

              <button
                className="btn btnSecondary"
                onClick={handleClearTransactions}
                type="button"
              >
                Clear All  
              </button>  
            </div>

            <TransactionList
              transactions={filteredTransactions}
              onDelete={handleDeleteTransaction}
              newTransactionId={newTransactionId}
            />
          </div>
        </div>      

        <aside className="dashboardSidebar">
          <div className="formPanel">
            <h2 className="sectionTitle">Add transaction</h2>
            <TransactionForm onAdd={handleAddTransaction} />
          </div>
        </aside>
      </div>  
    </div>  
  );
}


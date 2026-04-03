# SpendWise - Personal Finance Dashboard

SpendWise is a responsive personal finance deshboard built with **React and Vite**.
It allows users to track income and expenses, view spending insights through charts, and manage transactions with a clean and modern interface.

The project focuses on **component architecture, state management, data visualization and responsive UI design**.

---

## Screenshots

### Desktop App

![Desktop Screenshot 1](./screenshots/dashboard-desktop-1.png)
![Desktop Screenshot 2](./screenshots/dashboard-desktop-2.png)
![Desktop Screenshot 3](./screenshots/dashboard-desktop-3.png)
![Desktop Screenshot 4](./screenshots/dashboard-desktop-4.png)

### Darkmode Desktop App

![Darkmode Screenshot 1](./screenshots/dashboard-darkmode-1.png)
![Darkmode Screenshot 2](./screenshots/dashboard-darkmode-2.png)
![Darkmode Screenshot 3](./screenshots/dashboard-darkmode-3.png)
![Darkmode Screenshot 4](./screenshots/dashboard-darkmode-4.png)

### Mobile Layout

![Mobile Screenshot 1](./screenshots/dashboard-mobile-1.png)
![Mobile Screenshot 2](./screenshots/dashboard-mobile-2.png)
![Mobile Screenshot 3](./screenshots/dashboard-mobile-3.png)
![Mobile Screenshot 4](./screenshots/dashboard-mobile-4.png)
![Mobile Screenshot 5](./screenshots/dashboard-mobile-5.png)

---

## Features

- Add income and expense transactions
- Delete individual transactions
- Clear all transactions
- Filter transactions by type and category
- Summary cards showing income, expenses and balance
- Spending breakdown piechart
- Monthly income vs expense bar chart
- Dark mode toggle
- Responsive dashboard layout
- Animated transaction additions
- Persistent data using Local Storage

---

## Tech Stack

- **React**
- **Vite**
- **Recharts** - charting library for data visualisation
- **CSS** - custom resposive styling
- **Local Storage API** - persistent client-side data

---

## Key Implementation Notes

### State and Storage

`App.jsx` owns all application state and passes derived data down to child components. `useLocalStorage.js` is a custom hook that syncs state to localStorage automatically so transactions and dark mode preference survive page refreshes.

### Charts

`MonthlyIncomeExpenseChart.jsx` and `SpendingByCategoryChart.jsx` transform filtered transaction data for Recharts. Both components adapt their colours to the active light or dark theme.

### Filters

Filters are derived dynamically from the current transaction list so the category dropdown always stays in sync with the selected type filter.

---

## Why This Project Works for a Frontend Portfolio

This project demonstrates:

- Reusable React component architecture with clear separation of concerns
- Application state management using React hooks and a custom `useLocalStorage` hook
- Data transformation and visualisation using Recharts
- Responsive layout using CSS Grid and Flexbox
- Darkmode implementation using CSS variables
- Accessibility improvements including proper form labelling and ARIA support
- Small UI interactions and animations for better UX

---

## Possible Next Improvements

- Export transactions as CSV
- Editable transactions
- Monthly budget tracking
- User authentication
- Backend database storage

---

## Author Notes

This is a strong frontend portfolio piece because it demonstrates practical React skills alongside product thinking. In interviews, highlight component architecture, custom hooks, data trasnformation for charts, localStorage persistence and responsive design.

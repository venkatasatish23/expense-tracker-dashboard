# Expense Tracker Dashboard

A beginner-friendly React + Vite expense tracker built with React `useState` (no Redux yet).

## Features currently implemented
- Add income and expense transactions
- View transaction history
- Edit and delete transactions
- Calculate total income, total expenses, and available balance
- Transaction categories: Food, Travel, Shopping, Salary, Other

## Run locally
1. Extract the ZIP.
2. Open the `expense-tracker-dashboard` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project structure
```text
src/
  components/
    Dashboard.jsx
    Header.jsx
    SummaryCard.jsx
    TransactionForm.jsx
    TransactionList.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

This version uses React state in `App.jsx` and passes data/functions to child components through props. Plain Redux and LocalStorage persistence have not been added yet.

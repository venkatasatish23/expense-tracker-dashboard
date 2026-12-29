//Expense Tracker Dashboard - Git Practice
// Working on search feature in feature/search branch
import { useState, useEffect} from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() =>{
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(newTransaction) {
    setTransactions((previousTransactions) => [
      ...previousTransactions,
      newTransaction,
    ]);
  }

  function deleteTransaction(id) {
    setTransactions((previousTransactions) =>
      previousTransactions.filter((transaction) => transaction.id !== id)
    );
  }

  function updateTransaction(updatedTransaction) {
    setTransactions((previousTransactions) =>
      previousTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction
      )
    );
  }

  const totalIncome = transactions.reduce((total, transaction) => {
    if (transaction.type === "income") {
      return total + transaction.amount;
    }
    return total;
  }, 0);

  const totalExpenses = transactions.reduce((total, transaction) => {
    if (transaction.type === "expense") {
      return total + transaction.amount;
    }
    return total;
  }, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="app-shell">
      <Header />

      <main className="main-content">
        <Dashboard
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
        />

        <div className="content-grid">
          <section className="panel">
            <TransactionForm addTransaction={addTransaction} />
          </section>

          <section className="panel">
            <TransactionList
              transactions={transactions}
              deleteTransaction={deleteTransaction}
              updateTransaction={updateTransaction}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;

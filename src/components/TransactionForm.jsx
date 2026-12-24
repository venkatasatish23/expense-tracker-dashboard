import { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a title and an amount greater than zero.");
      return;
    }

    const transaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
    };

    addTransaction(transaction);
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
  }

  return (
    <div>
      <div className="panel-heading">
        <h2>Add transaction</h2>
        <p>Record money coming in or going out.</p>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <label>
          Transaction title
          <input
            type="text"
            placeholder="e.g. Monthly salary"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label>
          Amount (₹)
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="e.g. 25000"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>

        <label>
          Transaction type
          <select value={type} onChange={(event) => setType(event.target.value)}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Salary">Salary</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <button className="primary-button" type="submit">Add transaction</button>
      </form>
    </div>
  );
}

export default TransactionForm;

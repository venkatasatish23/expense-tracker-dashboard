import { useState } from "react";

function TransactionList({ transactions, deleteTransaction, updateTransaction }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editType, setEditType] = useState("expense");
  const [editCategory, setEditCategory] = useState("Food");

  function handleEdit(transaction) {
    setEditingId(transaction.id);
    setEditTitle(transaction.title);
    setEditAmount(String(transaction.amount));
    setEditType(transaction.type);
    setEditCategory(transaction.category);
  }

  function handleSave(id) {
    if (!editTitle.trim() || !editAmount || Number(editAmount) <= 0) {
      alert("Please enter valid transaction details.");
      return;
    }

    updateTransaction({
      id,
      title: editTitle.trim(),
      amount: Number(editAmount),
      type: editType,
      category: editCategory,
    });

    setEditingId(null);
  }

  function handleCancel() {
    setEditingId(null);
  }

  return (
    <div>
      <div className="panel-heading">
        <h2>Transaction history</h2>
        <p>{transactions.length} {transactions.length === 1 ? "record" : "records"}</p>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <span aria-hidden="true">🧾</span>
          <p>No transactions yet</p>
          <small>Add your first transaction using the form.</small>
        </div>
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <article className="transaction-item" key={transaction.id}>
              {editingId === transaction.id ? (
                <div className="edit-form">
                  <label>
                    Title
                    <input
                      value={editTitle}
                      onChange={(event) => setEditTitle(event.target.value)}
                    />
                  </label>

                  <label>
                    Amount (₹)
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={editAmount}
                      onChange={(event) => setEditAmount(event.target.value)}
                    />
                  </label>

                  <label>
                    Type
                    <select
                      value={editType}
                      onChange={(event) => setEditType(event.target.value)}
                    >
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </label>

                  <label>
                    Category
                    <select
                      value={editCategory}
                      onChange={(event) => setEditCategory(event.target.value)}
                    >
                      <option value="Food">Food</option>
                      <option value="Travel">Travel</option>
                      <option value="Shopping">Shopping</option>
                      <option value="Salary">Salary</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>

                  <div className="action-row">
                    <button className="small-button save-button" onClick={() => handleSave(transaction.id)}>
                      Save
                    </button>
                    <button className="small-button secondary-button" onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="transaction-main">
                    <div className="transaction-icon" aria-hidden="true">
                      {transaction.type === "income" ? "↙" : "↗"}
                    </div>
                    <div className="transaction-details">
                      <h3>{transaction.title}</h3>
                      <p>{transaction.category} <span>·</span> {transaction.type}</p>
                    </div>
                  </div>

                  <div className="transaction-side">
                    <strong className={transaction.type === "income" ? "amount-income" : "amount-expense"}>
                      {transaction.type === "income" ? "+" : "−"}₹{transaction.amount.toLocaleString("en-IN")}
                    </strong>
                    <div className="action-row">
                      <button className="small-button secondary-button" onClick={() => handleEdit(transaction)}>
                        Edit
                      </button>
                      <button className="small-button delete-button" onClick={() => deleteTransaction(transaction.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;

import SummaryCard from "./SummaryCard";

function Dashboard({ totalIncome, totalExpenses, balance }) {
  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <div>
          <h2> ** Overview **</h2>
          <p>Your financial summary</p>
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard title="Total Income" amount={totalIncome} variant="income" />
        <SummaryCard title="Total Expenses" amount={totalExpenses} variant="expense" />
        <SummaryCard title="Available Balance" amount={balance} variant="balance" />
      </div>
    </section>
  );
}

export default Dashboard;

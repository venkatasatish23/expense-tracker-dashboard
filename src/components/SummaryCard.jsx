function SummaryCard({ title, amount, variant }) {
  return (
    <article className={`summary-card ${variant || ""}`}>
      <p className="summary-label">{title}</p>
      <h3>₹{amount.toLocaleString("en-IN")}</h3>
    </article>
  );
}

export default SummaryCard;

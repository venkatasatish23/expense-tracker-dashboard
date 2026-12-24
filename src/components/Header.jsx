//Header component for Expence Tracker Dashboard
function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand-mark" aria-hidden="true">₹</div>
        <div>
          <h1>Expense Tracker System</h1>
          <p>Manage your income and expenses</p>
        </div>
      </div>
    </header>
  );
}

export default Header;

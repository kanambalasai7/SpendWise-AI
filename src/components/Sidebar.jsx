import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });

    window.location.reload();
  }

  return (
    <aside className="sidebar">
      {/* Logo */}

      <div className="sidebar-brand">
        <div className="mark">💰</div>

        <strong>Expense Tracker</strong>
      </div>

      {/* Navigation */}

      <nav className="sidebar-nav">

        <div className="sidebar-section-label">
          MENU
        </div>

        <Link
          to="/"
          className={`sidebar-link ${
            location.pathname === "/" ? "active" : ""
          }`}
        >
          <span className="ic">🏠</span>

          <span className="label">
            Dashboard
          </span>
        </Link>

        <Link
          to="/expenses"
          className={`sidebar-link ${
            location.pathname === "/expenses"
              ? "active"
              : ""
          }`}
        >
          <span className="ic">💸</span>

          <span className="label">
            Expenses
          </span>
        </Link>

        <Link
          to="/groups"
          className={`sidebar-link ${
            location.pathname === "/groups"
              ? "active"
              : ""
          }`}
        >
          <span className="ic">👥</span>

          <span className="label">
            Splitwise
          </span>
        </Link>

      <Link
to="/analytics"
className={`sidebar-link ${
location.pathname==="/analytics"?"active":""
}`}
>
<span className="ic">📊</span>
<span className="label">
Analytics
</span>
</Link>

      <Link
to="/profile"
className={`sidebar-link ${
location.pathname==="/profile"?"active":""
}`}
>
<span className="ic">👤</span>
<span className="label">
Profile
</span>
</Link>

      </nav>

      {/* Footer */}

      <div className="sidebar-footer">

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <span>🚪</span>

          <span>Logout</span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
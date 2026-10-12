import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) || {
      name: "User",
      email: "user@example.com",
    };

  const initials = user.name
    ? user.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "U";

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });

    window.location.reload();
  }

  return (
    <header className="topbar">

      {/* Left Side Empty */}

      <div></div>

      {/* Right Side */}

      <div
        className="topbar-actions"
        style={{ marginLeft: "auto" }}
      >
        <button className="icon-btn">
          🔔
          <span className="dot"></span>
        </button>

        <div
          className="profile-trigger"
          style={{ cursor: "default" }}
        >
          <div className="avatar">
            {initials}
          </div>

          <div className="who">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
        </div>

        <button
          className="btn btn-danger btn-sm"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>
      </div>

    </header>
  );
}

export default Navbar;
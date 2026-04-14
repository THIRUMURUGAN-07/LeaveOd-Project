import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="topbar">
      <div>
        <Link className="brand" to={user ? "/dashboard" : "/"}>
          Leave & OD Hub
        </Link>
        <p className="subbrand">Institution workflow for leave and on-duty approvals</p>
      </div>

      <nav className="topbar-actions">
        {!user && location.pathname !== "/login" && (
          <Link className="ghost-button" to="/login">
            Login
          </Link>
        )}
        {!user && location.pathname !== "/register" && (
          <Link className="solid-button" to="/register">
            Sign Up
          </Link>
        )}
        {user && (
          <>
            <span className="role-chip">{user.role.toUpperCase()}</span>
            <button type="button" className="ghost-button" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

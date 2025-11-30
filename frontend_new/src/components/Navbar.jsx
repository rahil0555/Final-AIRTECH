import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const nav = useNavigate();
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";
  const user = localStorage.getItem("user");

  const handleLogoClick = () => {
    nav("/");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    nav("/login");
  };

  return (
    <nav className="navbar">
      {/* Left: Home */}
      <div className="nav-left">
        <Link to="/" className="nav-link">
          Home
        </Link>
      </div>

      {/* Center: Brand */}
      <div className="nav-center" onClick={handleLogoClick}>
        AirTech
      </div>

      {/* Right: Auth / Logout */}
      <div className="nav-right">
        {user && !isAuthPage ? (
          <button className="nav-button" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/signup" className="nav-button">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

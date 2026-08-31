import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  // Check login state on route change
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const savedUser = localStorage.getItem("medicareUser");

    if (isLoggedIn && savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
      } catch (err) {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("medicareUser");
    setUser(null);
    setShowDropdown(false);
    navigate("/login");
  };

  const displayName = user?.name || user?.username || "Kushal";
  const userInitial = displayName.charAt(0).toUpperCase();

  return (
    <header className="medicare-header">
      <nav className="navbar-container">
        
        {/* ================= LOGO ================= */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
              <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 8V16M8 12H16" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="logo-text">Medi<span>Care</span></span>
        </Link>

        {/* ================= NAV LINKS ================= */}
        <div className="nav-menu">
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
            Home
          </NavLink>
          <NavLink to="/hospitals" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
            Hospitals
          </NavLink>
          <NavLink to="/doctors" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
            Doctors
          </NavLink>
          <NavLink to="/appointment" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
            Book Appointment
          </NavLink>
          <NavLink to="/appointments" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>
            📋 My Appointments
          </NavLink>
        </div>

        {/* ================= AUTH / PROFILE ================= */}
        <div className="nav-auth-section">
          {user ? (
            <div className="profile-dropdown-wrapper">
              <button 
                className="nav-profile-btn" 
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <div className="nav-avatar">{userInitial}</div>
                <span className="nav-username">{displayName}</span>
                <span className="dropdown-arrow">▼</span>
              </button>

              {showDropdown && (
                <div className="nav-dropdown-menu">
                  <div className="dropdown-header">
                    <p className="dd-name">{displayName}</p>
                    <p className="dd-email">{user.email || "kushalalw86@gmail.com"}</p>
                  </div>
                  <hr />
                  <Link to="/profile" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    👤 View Profile
                  </Link>
                  <Link to="/appointments" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                    📅 My Bookings
                  </Link>
                  <hr />
                  <button className="dropdown-item logout" onClick={handleLogout}>
                    ↪ Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/register" className="btn-register">
                📝 Register
              </Link>
              <Link to="/login" className="btn-login">
                🔐 Login
              </Link>
            </div>
          )}
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
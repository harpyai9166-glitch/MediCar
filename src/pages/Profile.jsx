import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("medicareUser");
    const loggedIn = localStorage.getItem("isLoggedIn");

    if (!savedUser || loggedIn !== "true") {
      navigate("/login");
      return;
    }

    try {
      setUser(JSON.parse(savedUser));
    } catch (error) {
      console.error("Invalid user data");
      localStorage.removeItem("medicareUser");
      localStorage.removeItem("isLoggedIn");
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("medicareUser");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  const userName = user.name || user.username || "User";
  const email = user.email || "No email available";
  const phone = user.phone || user.mobile || "Not provided";

  // First letter / initials
  const initials = userName
    .trim()
    .split(" ")
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="profile-page">

      {/* Background decoration */}
      <div className="profile-bg-circle circle-one"></div>
      <div className="profile-bg-circle circle-two"></div>

      <div className="profile-container">

        {/* ================= PROFILE HEADER ================= */}
        <div className="profile-header">

          <div className="profile-avatar-wrapper">
            <div className="profile-avatar">
              {initials}
            </div>

            <span className="online-dot"></span>
          </div>

          <div className="profile-title">
            <div className="welcome-text">
              Welcome, <span>{userName}</span> 👋
            </div>

            <p>Your MediCare Profile</p>

            <span className="profile-status">
              <span className="status-dot"></span>
              Active Member
            </span>
          </div>

        </div>

        {/* ================= PROFILE CONTENT ================= */}
        <div className="profile-content">

          <div className="section-title">
            <div>
              <span className="small-label">ACCOUNT</span>
              <h2>Personal Information</h2>
            </div>

            <button
              className="edit-btn"
              onClick={() => alert("Edit profile feature coming soon!")}
            >
              ✏️ Edit Profile
            </button>
          </div>

          {/* ================= INFO CARDS ================= */}
          <div className="info-grid">

            <div className="info-card">
              <div className="info-icon name-icon">
                👤
              </div>

              <div className="info-details">
                <span className="info-label">Full Name</span>
                <strong>{userName}</strong>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon email-icon">
                ✉️
              </div>

              <div className="info-details">
                <span className="info-label">Email Address</span>
                <strong>{email}</strong>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon phone-icon">
                📱
              </div>

              <div className="info-details">
                <span className="info-label">Phone Number</span>
                <strong>{phone}</strong>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon health-icon">
                🏥
              </div>

              <div className="info-details">
                <span className="info-label">Account Type</span>
                <strong>MediCare Patient</strong>
              </div>
            </div>

          </div>

          {/* ================= PROFILE STATS ================= */}
          <div className="profile-stats">

            <div className="stat-box">
              <div className="stat-icon">📅</div>
              <div>
                <strong>Appointments</strong>
                <span>Manage your visits</span>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">❤️</div>
              <div>
                <strong>Healthcare</strong>
                <span>Your health matters</span>
              </div>
            </div>

            <div className="stat-box">
              <div className="stat-icon">🔒</div>
              <div>
                <strong>Secure Account</strong>
                <span>Your data is protected</span>
              </div>
            </div>

          </div>

          {/* ================= ACTION BUTTONS ================= */}
          <div className="profile-actions">

            <button
              className="home-btn"
              onClick={() => navigate("/")}
            >
              <span>←</span>
              Back to Home
            </button>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              <span>↪</span>
              Logout
            </button>

          </div>

        </div>

        {/* ================= FOOTER ================= */}
        <div className="profile-footer">
          <span>🏥</span>
          MediCare Healthcare Platform
          <span className="footer-dot">•</span>
          Your Health, Our Priority
        </div>

      </div>
    </div>
  );
}

export default Profile;
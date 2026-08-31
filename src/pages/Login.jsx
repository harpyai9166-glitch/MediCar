import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==============================
  // HANDLE INPUT
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // ==============================
  // LOGIN
  // ==============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      // Get user by email
      const response = await axios.get(
        `http://localhost:5000/registrations?email=${encodeURIComponent(
          formData.email.trim()
        )}`
      );

      const users = response.data;

      // Email not found
      if (users.length === 0) {
        setError("Account not found. Please register first.");
        setLoading(false);
        return;
      }

      const user = users[0];

      // Password check
      if (user.password !== formData.password) {
        setError("Incorrect password. Please try again.");
        setLoading(false);
        return;
      }

      // ==============================
      // SAVE LOGGED-IN USER
      // ==============================

      localStorage.setItem(
        "medicareUser",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // Redirect to profile
      navigate("/profile");

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        "Unable to login. Please make sure JSON Server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* ==============================
          LEFT SECTION
      ============================== */}

      <div className="login-left">

        <div className="login-overlay">

          <div className="login-brand">
            🏥 Medicare
          </div>

          <h1>
            Welcome Back
            <span> to Medicare</span>
          </h1>

          <p>
            Login to manage your healthcare business,
            update your profile and connect with patients.
          </p>

          <div className="login-features">

            <div className="login-feature">
              <span>✓</span>

              <div>
                <strong>Manage Your Profile</strong>

                <small>
                  Update your business information anytime.
                </small>
              </div>
            </div>

            <div className="login-feature">
              <span>✓</span>

              <div>
                <strong>Update Website</strong>

                <small>
                  Add or change your business website.
                </small>
              </div>
            </div>

            <div className="login-feature">
              <span>✓</span>

              <div>
                <strong>Manage Timings</strong>

                <small>
                  Keep your opening and closing timings updated.
                </small>
              </div>
            </div>

          </div>

        </div>

      </div>


      {/* ==============================
          RIGHT SECTION
      ============================== */}

      <div className="login-right">

        <div className="login-card">

          {/* HEADER */}

          <div className="login-header">

            <div className="login-icon">
              🔐
            </div>

            <div>
              <h2>
                Login
              </h2>

              <p>
                Access your healthcare account
              </p>
            </div>

          </div>


          {/* ERROR */}

          {error && (
            <div className="login-error">
              ⚠️ {error}
            </div>
          )}


          {/* FORM */}

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="login-form-group">

              <label>
                Email Address
                <span>*</span>
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                autoComplete="email"
              />

            </div>


            {/* PASSWORD */}

            <div className="login-form-group">

              <label>
                Password
                <span>*</span>
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
              />

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login →"}
            </button>

          </form>


          {/* REGISTER */}

          <div className="register-link">

            Don't have an account?

            <Link to="/register">
              Register Now
            </Link>

          </div>


          {/* HOME */}

          <div className="login-back-home">

            <Link to="/">
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
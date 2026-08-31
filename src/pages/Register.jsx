import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    password: "",
    mobile: "",
    role: "",
    location: "",
    website: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==============================
  // HANDLE INPUT CHANGE
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // ==============================
  // FORM SUBMIT
  // ==============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Required fields validation
    if (
      !formData.businessName ||
      !formData.email ||
      !formData.password ||
      !formData.mobile ||
      !formData.role ||
      !formData.location
    ) {
      setError("Please fill all required fields.");
      return;
    }

    // Mobile validation
    if (!/^[0-9]{10}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Password validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      // Check whether email already exists
      const existingUsers = await axios.get(
        `http://localhost:5000/registrations?email=${encodeURIComponent(
          formData.email
        )}`
      );

      if (existingUsers.data.length > 0) {
        setError("This email is already registered.");
        setLoading(false);
        return;
      }

      // Check whether mobile already exists
      const existingMobile = await axios.get(
        `http://localhost:5000/registrations?mobile=${encodeURIComponent(
          formData.mobile
        )}`
      );

      if (existingMobile.data.length > 0) {
        setError("This mobile number is already registered.");
        setLoading(false);
        return;
      }

      // Save registration
      const response = await axios.post(
        "http://localhost:5000/registrations",
        {
          businessName: formData.businessName.trim(),
          email: formData.email.trim(),
          password: formData.password,
          mobile: formData.mobile,
          role: formData.role,
          location: formData.location.trim(),
          website: formData.website.trim(),
          createdAt: new Date().toISOString(),
        }
      );

      if (response.status === 201) {
        setSuccess("Registration successful! 🎉");

        setFormData({
          businessName: "",
          email: "",
          password: "",
          mobile: "",
          role: "",
          location: "",
          website: "",
        });

        // Go to home page after 1.5 seconds
        setTimeout(() => {
          navigate("/");
        }, 1500);
      }
    } catch (err) {
      console.error("Registration Error:", err);

      setError(
        "Registration failed. Please make sure JSON Server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* ==============================
          LEFT SECTION
      ============================== */}

      <div className="register-left">

        <div className="register-overlay">

          <div className="register-brand">
            🏥 MediCare
          </div>

          <h1>
            Join MediCare
            <span> Healthcare Network</span>
          </h1>

          <p>
            Register your Hospital, Clinic or Medical Store and connect
            with patients through our trusted healthcare platform.
          </p>

          <div className="register-features">

            <div className="register-feature">
              <span>✓</span>
              <div>
                <strong>Reach More Patients</strong>
                <small>
                  Make your healthcare service visible online.
                </small>
              </div>
            </div>

            <div className="register-feature">
              <span>✓</span>
              <div>
                <strong>Easy Registration</strong>
                <small>
                  Create your healthcare profile in minutes.
                </small>
              </div>
            </div>

            <div className="register-feature">
              <span>✓</span>
              <div>
                <strong>Trusted Platform</strong>
                <small>
                  Manage your healthcare business through MediCare.
                </small>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* ==============================
          RIGHT SECTION
      ============================== */}

      <div className="register-right">

        <div className="register-card">

          <div className="register-header">

            <div className="register-icon">
              🏥
            </div>

            <div>
              <h2>Register Your Business</h2>

              <p>
                Join our healthcare network
              </p>
            </div>

          </div>

          {/* SUCCESS MESSAGE */}

          {success && (
            <div className="success-message">
              {success}
            </div>
          )}

          {/* ERROR MESSAGE */}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* BUSINESS NAME */}

            <div className="form-group">

              <label>
                Business / Website Name
                <span>*</span>
              </label>

              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Enter hospital / clinic / medical store name"
              />

            </div>

            {/* EMAIL */}

            <div className="form-group">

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
              />

            </div>

            {/* PASSWORD */}

            <div className="form-group">

              <label>
                Password
                <span>*</span>
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
              />

            </div>

            {/* MOBILE */}

            <div className="form-group">

              <label>
                Mobile Number
                <span>*</span>
              </label>

              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Enter 10-digit mobile number"
                maxLength="10"
              />

            </div>

            {/* ROLE */}

            <div className="form-group">

              <label>
                Business Type / Role
                <span>*</span>
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="">
                  Select your business type
                </option>

                <option value="Hospital">
                  🏥 Hospital
                </option>

                <option value="Clinic">
                  🩺 Clinic
                </option>

                <option value="Medical Store">
                  💊 Medical Store
                </option>

              </select>

            </div>

            {/* LOCATION */}

            <div className="form-group">

              <label>
                Location
                <span>*</span>
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Example: Alwar, Rajasthan"
              />

            </div>

            {/* WEBSITE */}

            <div className="form-group">

              <label>
                Website URL
                <small>Optional</small>
              </label>

              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://yourwebsite.com"
              />

            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? "Registering..." : "Create Account →"}
            </button>

          </form>

          {/* LOGIN */}

          <div className="login-link">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </div>

          {/* BACK HOME */}

          <div className="back-home">

            <Link to="/">
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
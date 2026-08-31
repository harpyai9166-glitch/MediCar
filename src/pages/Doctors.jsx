import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDoctors } from "../services/api";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==============================
  // FETCH DOCTORS
  // ==============================

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDoctors();

      if (!Array.isArray(data)) {
        throw new Error("Doctors data is not an array");
      }

      setDoctors(data);
    } catch (error) {
      console.error("Doctors API Error:", error);

      setDoctors([]);

      setError(
        "Doctors data load nahi ho paya. Please make sure JSON Server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ==============================
  // SEARCH
  // ==============================

  const searchText = search.toLowerCase().trim();

  const filteredDoctors = doctors.filter((doctor) => {
    if (!searchText) {
      return true;
    }

    return (
      doctor.name?.toLowerCase().includes(searchText) ||
      doctor.specialty?.toLowerCase().includes(searchText) ||
      doctor.hospital?.toLowerCase().includes(searchText) ||
      doctor.city?.toLowerCase().includes(searchText) ||
      doctor.state?.toLowerCase().includes(searchText)
    );
  });

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="doctor-message">
        <div className="loading-spinner"></div>

        <h3>Loading Doctors...</h3>

        <p>Please wait a moment.</p>
      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div className="doctor-message">
        <div className="message-icon">⚠️</div>

        <h3>Something went wrong</h3>

        <p>{error}</p>

        <button
          className="retry-btn"
          onClick={fetchDoctors}
        >
          🔄 Try Again
        </button>

        <p className="server-help">
          JSON Server should be running on port 5000.
        </p>
      </div>
    );
  }

  return (
    <div className="doctors-page">

      {/* ==============================
          HERO
      ============================== */}

      <section className="doctors-hero">

        <div className="hero-circle hero-circle-one"></div>
        <div className="hero-circle hero-circle-two"></div>

        <div className="doctors-hero-content">

          <span className="doctors-badge">
            👨‍⚕️ Trusted Healthcare Professionals
          </span>

          <h1>
            Find the Right
            <span> Doctor for You</span>
          </h1>

          <p>
            Find experienced doctors by specialty,
            hospital or city and choose the right
            healthcare professional for your needs.
          </p>

          {/* SEARCH */}

          <div className="doctor-search">

            <span className="search-icon">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search doctor, specialty, hospital or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="clear-search"
                onClick={() => setSearch("")}
              >
                ✕
              </button>
            )}

            <span className="search-count">
              {filteredDoctors.length}
            </span>

          </div>

          <div className="search-result">

            {search ? (
              <>
                <strong>
                  {filteredDoctors.length}
                </strong>{" "}
                doctor
                {filteredDoctors.length !== 1 ? "s" : ""} found
              </>
            ) : (
              <>
                <strong>{doctors.length}</strong>{" "}
                doctors available
              </>
            )}

          </div>

        </div>
      </section>

      {/* ==============================
          DOCTORS
      ============================== */}

      <section className="doctors-section">

        <div className="doctors-heading">

          <div>
            <span className="section-label">
              OUR DOCTORS
            </span>

            <h2>
              Meet Our Experienced
              <span> Doctors</span>
            </h2>
          </div>

          <div className="doctor-total">
            <strong>
              {filteredDoctors.length}
            </strong>

            <span>Doctors Found</span>
          </div>

        </div>

        {/* ==============================
            GRID
        ============================== */}

        <div className="doctors-grid">

          {filteredDoctors.length > 0 ? (

            filteredDoctors.map((doctor) => (

              <div
                className="doctor-card"
                key={doctor.id}
              >

                {/* TOP */}

                <div className="card-top">

                  <div className="doctor-avatar">
                    👨‍⚕️
                  </div>

                  <span className="verified">
                    ✓ Verified
                  </span>

                </div>

                {/* NAME */}

                <h3>
                  {doctor.name || "Doctor"}
                </h3>

                {/* SPECIALTY */}

                <span className="specialty">
                  🩺 {doctor.specialty || "General Physician"}
                </span>

                {/* RATING */}

                <div className="rating">

                  <span>
                    ★★★★★
                  </span>

                  <strong>
                    {doctor.rating || "4.5"}
                  </strong>

                  <small>
                    Excellent
                  </small>

                </div>

                {/* DETAILS */}

                <div className="doctor-details">

                  <div className="detail">

                    <span>💼</span>

                    <div>
                      <small>Experience</small>

                      <strong>
                        {doctor.experience || 0} Years
                      </strong>
                    </div>

                  </div>

                  <div className="detail">

                    <span>🏥</span>

                    <div>
                      <small>Hospital</small>

                      <strong>
                        {doctor.hospital || "Hospital"}
                      </strong>
                    </div>

                  </div>

                  <div className="detail">

                    <span>📍</span>

                    <div>
                      <small>Location</small>

                      <strong>
                        {doctor.city ||
                          doctor.state ||
                          "India"}
                      </strong>
                    </div>

                  </div>

                </div>

                {/* FOOTER */}

                <div className="doctor-footer">

                  <div className="fee">

                    <small>
                      Consultation Fee
                    </small>

                    <strong>
                      ₹{doctor.consultationFee ?? 500}
                    </strong>

                  </div>

                  <Link
                    to={`/appointment?hospital=${encodeURIComponent(
                      doctor.hospital || ""
                    )}&doctor=${encodeURIComponent(
                      doctor.name || ""
                    )}`}
                    className="appointment-button"
                  >
                    Book Appointment
                    <span>→</span>
                  </Link>

                </div>

              </div>

            ))

          ) : (

            <div className="no-result">

              <div className="no-result-icon">
                🔍
              </div>

              <h2>
                No Doctors Found
              </h2>

              <p>
                No doctor found for{" "}
                <strong>"{search}"</strong>
              </p>

              <button
                className="clear-result"
                onClick={() => setSearch("")}
              >
                Show All Doctors
              </button>

            </div>

          )}

        </div>

      </section>

    </div>
  );
}

export default Doctors;
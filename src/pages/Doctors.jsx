import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==============================
  // FETCH DOCTORS
  // ==============================

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/doctors"
      );

      setDoctors(response.data);
      setError("");
    } catch (err) {
      console.error("Doctors Error:", err);
      setError("Doctors data load nahi ho paya.");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // SEARCH FILTER
  // ==============================

  const filteredDoctors = doctors.filter((doctor) => {
    const searchText = search.toLowerCase().trim();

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
        <div className="message-icon">
          ⚠️
        </div>

        <h3>Something went wrong</h3>

        <p>{error}</p>

        <button
          className="retry-btn"
          onClick={fetchDoctors}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="doctors-page">

      {/* =========================================
          HERO SECTION
      ========================================= */}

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

          {/* =================================
              SEARCH BOX
          ================================= */}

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
                {filteredDoctors.length !== 1
                  ? "s"
                  : ""}{" "}
                found
              </>
            ) : (
              <>
                <strong>
                  {doctors.length}
                </strong>{" "}
                doctors available
              </>
            )}

          </div>

        </div>

      </section>


      {/* =========================================
          DOCTORS SECTION
      ========================================= */}

      <section className="doctors-section">

        {/* SECTION HEADING */}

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

            <span>
              Doctors Found
            </span>

          </div>

        </div>


        {/* =========================================
            DOCTORS GRID
        ========================================= */}

        <div className="doctors-grid">

          {filteredDoctors.length > 0 ? (

            filteredDoctors.map((doctor) => (

              <div
                className="doctor-card"
                key={doctor.id}
              >

                {/* CARD TOP */}

                <div className="card-top">

                  <div className="doctor-avatar">
                    👨‍⚕️
                  </div>

                  <span className="verified">
                    ✓ Verified
                  </span>

                </div>


                {/* DOCTOR NAME */}

                <h3>
                  {doctor.name}
                </h3>


                {/* SPECIALTY */}

                <span className="specialty">
                  🩺{" "}
                  {doctor.specialty ||
                    "General Physician"}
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


                {/* DOCTOR DETAILS */}

                <div className="doctor-details">

                  {/* Experience */}

                  <div className="detail">

                    <span>
                      💼
                    </span>

                    <div>

                      <small>
                        Experience
                      </small>

                      <strong>
                        {doctor.experience || 0} Years
                      </strong>

                    </div>

                  </div>


                  {/* Hospital */}

                  <div className="detail">

                    <span>
                      🏥
                    </span>

                    <div>

                      <small>
                        Hospital
                      </small>

                      <strong>
                        {doctor.hospital ||
                          "Hospital"}
                      </strong>

                    </div>

                  </div>


                  {/* Location */}

                  <div className="detail">

                    <span>
                      📍
                    </span>

                    <div>

                      <small>
                        Location
                      </small>

                      <strong>
                        {doctor.city ||
                          doctor.state ||
                          "India"}
                      </strong>

                    </div>

                  </div>

                </div>


                {/* =================================
                    CARD FOOTER
                ================================= */}

                <div className="doctor-footer">

                  <div className="fee">

                    <small>
                      Consultation Fee
                    </small>

                    <strong>
                      ₹
                      {doctor.consultationFee ||
                        500}
                    </strong>

                  </div>


                  {/* BOOK APPOINTMENT */}

                  <Link
                    to={`/appointment?hospital=${encodeURIComponent(
                      doctor.hospital || ""
                    )}&doctor=${encodeURIComponent(
                      doctor.name || ""
                    )}`}
                    className="appointment-button"
                  >
                    Book Appointment

                    <span>
                      →
                    </span>

                  </Link>

                </div>

              </div>

            ))

          ) : (

            /* =================================
               NO RESULT
            ================================= */

            <div className="no-result">

              <div className="no-result-icon">
                🔍
              </div>

              <h2>
                No Doctors Found
              </h2>

              <p>
                No doctor found for{" "}
                <strong>
                  "{search}"
                </strong>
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
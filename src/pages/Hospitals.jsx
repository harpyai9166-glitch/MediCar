import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import "./Hospitals.css";

function Hospitals() {
  const [searchParams] = useSearchParams();

  const selectedState = searchParams.get("state");
  const selectedCity = searchParams.get("city");

  // ==============================
  // STATES
  // ==============================

  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // ==============================
  // FETCH HOSPITALS + DOCTORS
  // ==============================

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const hospitalResponse = await axios.get(
        "http://localhost:5000/hospitals"
      );

      setHospitals(hospitalResponse.data);

      try {
        const doctorResponse = await axios.get(
          "http://localhost:5000/doctors"
        );

        setDoctors(doctorResponse.data);
      } catch (doctorError) {
        console.error("Doctors API Error:", doctorError);
        setDoctors([]);
      }
    } catch (err) {
      console.error("Hospital API Error:", err);

      setError(
        "Hospital data load nahi ho paya. JSON Server check karo."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // GET DOCTORS OF HOSPITAL
  // ==============================

  const getHospitalDoctors = (hospitalName) => {
    return doctors.filter(
      (doctor) =>
        doctor.hospital?.trim().toLowerCase() ===
        hospitalName?.trim().toLowerCase()
    );
  };

  // ==============================
  // FILTER + SEARCH
  // ==============================

  const filteredHospitals = hospitals.filter((hospital) => {
    const hospitalState =
      hospital.state?.trim().toLowerCase();

    const hospitalCity =
      hospital.city?.trim().toLowerCase();

    const stateMatch = selectedState
      ? hospitalState === selectedState.trim().toLowerCase()
      : true;

    const cityMatch = selectedCity
      ? hospitalCity === selectedCity.trim().toLowerCase()
      : true;

    const search = searchTerm.trim().toLowerCase();

    const hospitalDoctors = getHospitalDoctors(
      hospital.name
    );

    const doctorMatch = hospitalDoctors.some(
      (doctor) =>
        doctor.name?.toLowerCase().includes(search) ||
        doctor.specialty?.toLowerCase().includes(search)
    );

    const searchMatch =
      search === "" ||
      hospital.name?.toLowerCase().includes(search) ||
      hospital.location?.toLowerCase().includes(search) ||
      hospital.city?.toLowerCase().includes(search) ||
      hospital.state?.toLowerCase().includes(search) ||
      hospital.category?.toLowerCase().includes(search) ||
      hospital.type?.toLowerCase().includes(search) ||
      doctorMatch;

    return (
      stateMatch &&
      cityMatch &&
      searchMatch
    );
  });

  // ==============================
  // CLEAR SEARCH
  // ==============================

  const clearSearch = () => {
    setSearchTerm("");
  };

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div className="hospital-message">
        <div className="loading-spinner"></div>
        <h3>Loading Hospitals...</h3>
        <p>Please wait a moment.</p>
      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div className="hospital-message">
        <div className="message-icon">⚠️</div>

        <h3>Something went wrong</h3>

        <p>{error}</p>

        <button
          className="retry-btn"
          onClick={fetchData}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="hospitals-page">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="hospitals-hero">

        <div className="hospital-hero-circle circle-one"></div>
        <div className="hospital-hero-circle circle-two"></div>

        <div className="hospitals-hero-content">

          <span className="hospital-badge">
            🏥 Trusted Healthcare Network
          </span>

          <h1>
            Find the Right
            <span> Hospital for You</span>
          </h1>

          <p>
            Discover trusted hospitals, experienced doctors
            and quality healthcare services near you.
          </p>

          {/* SEARCH */}

          <div className="hospital-search">

            <span className="hospital-search-icon">
              🔍
            </span>

            <input
              type="text"
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              placeholder="Search hospital, city, doctor or specialty..."
            />

            {searchTerm && (
              <button
                className="hospital-clear"
                onClick={clearSearch}
              >
                ✕
              </button>
            )}

            <div className="hospital-search-count">
              {filteredHospitals.length}
            </div>

          </div>

          <div className="hospital-search-hint">
            Try: <strong>Solanki Hospital</strong> or{" "}
            <strong>Lok Nayak Hospital</strong>
          </div>

          {/* RESULT */}

          <div className="hospital-result">

            <strong>
              {filteredHospitals.length}
            </strong>

            {" "}
            hospital
            {filteredHospitals.length !== 1
              ? "s"
              : ""}{" "}
            found
          </div>

        </div>
      </section>

      {/* =========================================
          LOCATION FILTER
      ========================================= */}

      {(selectedState || selectedCity) && (
        <div className="location-filter">

          <span className="location-filter-icon">
            📍
          </span>

          <span>
            {selectedState || ""}
          </span>

          {selectedCity && (
            <>
              <b>→</b>

              <span>
                {selectedCity}
              </span>
            </>
          )}

        </div>
      )}

      {/* =========================================
          HOSPITAL SECTION
      ========================================= */}

      <section className="hospitals-section">

        {/* SECTION HEADER */}

        <div className="hospital-section-header">

          <div>

            <span className="hospital-section-label">
              OUR HOSPITALS
            </span>

            <h2>
              Explore Trusted
              <span> Hospitals</span>
            </h2>

            <p>
              Choose from verified hospitals and
              healthcare professionals.
            </p>

          </div>

          <div className="hospital-total">

            <strong>
              {filteredHospitals.length}
            </strong>

            <span>
              Hospitals Found
            </span>

          </div>

        </div>

        {/* =========================================
            HOSPITAL GRID
        ========================================= */}

        {filteredHospitals.length === 0 ? (

          <div className="hospital-no-result">

            <div className="no-result-icon">
              🔍
            </div>

            <h2>
              No Hospitals Found
            </h2>

            <p>
              No hospital found for{" "}
              <strong>
                "{searchTerm}"
              </strong>
            </p>

            <button
              className="show-all-btn"
              onClick={clearSearch}
            >
              Show All Hospitals
            </button>

          </div>

        ) : (

          <div className="hospitals-grid">

            {filteredHospitals.map((hospital) => {

              const hospitalDoctors =
                getHospitalDoctors(
                  hospital.name
                );

              return (

                <article
                  className="hospital-card"
                  key={hospital.id}
                >

                  {/* CARD TOP */}

                  <div className="hospital-card-top">

                    <div className="hospital-icon">
                      🏥
                    </div>

                    <span className="verified-hospital">
                      ✓ Verified
                    </span>

                  </div>

                  {/* HOSPITAL NAME */}

                  <h3 className="hospital-name">
                    {hospital.name}
                  </h3>

                  {/* LOCATION */}

                  <div className="hospital-location">
                    <span>📍</span>
                    <span>
                      {hospital.location ||
                        `${hospital.city || ""}, ${
                          hospital.state || ""
                        }`}
                    </span>
                  </div>

                  {/* BADGES */}

                  <div className="hospital-badges">

                    {hospital.category && (
                      <span className="category-badge">
                        {hospital.category}
                      </span>
                    )}

                    {hospital.type && (
                      <span className="type-badge">
                        {hospital.type}
                      </span>
                    )}

                  </div>

                  {/* RATING */}

                  <div className="hospital-rating">

                    <div className="stars">
                      ★★★★★
                    </div>

                    <strong>
                      {hospital.rating || "4.5"}
                    </strong>

                    <span>
                      ({hospital.reviews || 0} reviews)
                    </span>

                  </div>

                  {/* FEE */}

                  <div className="hospital-fee">

                    <div className="fee-icon">
                      ₹
                    </div>

                    <div>
                      <small>
                        Consultation Fee
                      </small>

                      <strong>
                        {hospital.consultationFee === 0
                          ? "Free"
                          : `₹${hospital.consultationFee}`}
                      </strong>
                    </div>

                  </div>

                  {/* =================================
                      DOCTORS
                  ================================= */}

                  <div className="hospital-doctors">

                    <div className="doctors-title">

                      <div className="doctors-title-icon">
                        👨‍⚕️
                      </div>

                      <div>
                        <h4>
                          Available Doctors
                        </h4>

                        <span>
                          {hospitalDoctors.length}{" "}
                          doctor
                          {hospitalDoctors.length !== 1
                            ? "s"
                            : ""}
                        </span>
                      </div>

                    </div>

                    {hospitalDoctors.length === 0 ? (

                      <div className="no-doctor">
                        Doctor information currently
                        unavailable.
                      </div>

                    ) : (

                      <div className="doctor-list">

                        {hospitalDoctors
                          .slice(0, 3)
                          .map((doctor) => (

                            <div
                              className="hospital-doctor-card"
                              key={doctor.id}
                            >

                              <div className="doctor-avatar">
                                👨‍⚕️
                              </div>

                              <div className="doctor-data">

                                <h5>
                                  {doctor.name}
                                </h5>

                                <span>
                                  🩺{" "}
                                  {doctor.specialty ||
                                    "General Physician"}
                                </span>

                                <div className="doctor-meta">

                                  <span>
                                    💼{" "}
                                    {doctor.experience ||
                                      0} years
                                  </span>

                                  <span>
                                    ⭐{" "}
                                    {doctor.rating ||
                                      "4.5"}
                                  </span>

                                </div>

                              </div>

                            </div>

                          ))}

                      </div>

                    )}

                    {hospitalDoctors.length > 3 && (
                      <div className="more-doctors">
                        +{hospitalDoctors.length - 3} more doctors
                      </div>
                    )}

                  </div>

                  {/* =================================
                      CARD FOOTER
                  ================================= */}

                  <div className="hospital-card-footer">

                    <div className="availability">

                      <span className="online-dot"></span>

                      <span>
                        Available for consultation
                      </span>

                    </div>

                    <Link
                      to={`/appointment?hospital=${encodeURIComponent(
                        hospital.name
                      )}`}
                      className="hospital-appointment-btn"
                    >
                      <span>
                        📅 Book Appointment
                      </span>

                      <b>
                        →
                      </b>
                    </Link>

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </section>

    </div>
  );
}

export default Hospitals;
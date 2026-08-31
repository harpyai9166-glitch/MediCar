import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function HospitalDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hospital, setHospital] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ============================
  // LOAD HOSPITAL + DOCTORS
  // ============================

  useEffect(() => {
    fetchHospitalData();
  }, [id]);

  const fetchHospitalData = async () => {
    try {
      setLoading(true);
      setError("");

      // Hospital data
      const hospitalResponse = await axios.get(
        `http://localhost:5000/hospitals/${id}`
      );

      // Doctors data
      const doctorResponse = await axios.get(
        "http://localhost:5000/doctors"
      );

      setHospital(hospitalResponse.data);

      // Hospital के doctors filter
      const hospitalDoctors =
        doctorResponse.data.filter(
          (doctor) =>
            doctor.hospital ===
            hospitalResponse.data.name
        );

      setDoctors(hospitalDoctors);

    } catch (error) {
      console.error(
        "Hospital Details Error:",
        error
      );

      setError(
        "Hospital information load nahi ho payi."
      );

    } finally {
      setLoading(false);
    }
  };

  // ============================
  // BOOK APPOINTMENT
  // ============================

  const bookAppointment = (doctor = null) => {
    if (!hospital) return;

    let url =
      `/appointment?hospital=${encodeURIComponent(
        hospital.name
      )}`;

    if (doctor) {
      url +=
        `&doctor=${encodeURIComponent(
          doctor.name
        )}`;
    }

    navigate(url);
  };

  // ============================
  // LOADING
  // ============================

  if (loading) {
    return (
      <div style={styles.message}>
        <div style={styles.loadingIcon}>
          🏥
        </div>

        <h2>
          Loading Hospital...
        </h2>

        <p>
          Please wait...
        </p>
      </div>
    );
  }

  // ============================
  // ERROR
  // ============================

  if (error) {
    return (
      <div style={styles.message}>

        <div style={styles.errorIcon}>
          ❌
        </div>

        <h2>
          Something went wrong
        </h2>

        <p>
          {error}
        </p>

        <button
          onClick={() =>
            navigate("/india-hospitals")
          }
          style={styles.backButton}
        >
          ← Back to Hospitals
        </button>

      </div>
    );
  }

  // ============================
  // HOSPITAL NOT FOUND
  // ============================

  if (!hospital) {
    return (
      <div style={styles.message}>

        <div style={styles.errorIcon}>
          🏥
        </div>

        <h2>
          Hospital Not Found
        </h2>

        <button
          onClick={() =>
            navigate("/india-hospitals")
          }
          style={styles.backButton}
        >
          ← Back to Hospitals
        </button>

      </div>
    );
  }

  // ============================
  // MAIN PAGE
  // ============================

  return (
    <div style={styles.container}>

      {/* =========================
          BACK BUTTON
      ========================= */}

      <div style={styles.topBar}>

        <button
          onClick={() =>
            navigate(-1)
          }
          style={styles.backButton}
        >
          ← Back
        </button>

      </div>


      {/* =========================
          HOSPITAL HERO
      ========================= */}

      <section style={styles.hero}>

        <div style={styles.hospitalIcon}>
          🏥
        </div>

        <div style={styles.heroContent}>

          <div style={styles.badges}>

            <span
              style={
                hospital.type === "Government"
                  ? styles.govBadge
                  : styles.privateBadge
              }
            >
              {hospital.type}
            </span>

            {hospital.emergency && (
              <span style={styles.emergencyBadge}>
                🚑 24×7 Emergency
              </span>
            )}

          </div>

          <h1 style={styles.title}>
            {hospital.name}
          </h1>

          <p style={styles.location}>
            📍 {hospital.address}
          </p>

          <div style={styles.rating}>

            ⭐

            <strong>
              {hospital.rating}
            </strong>

            <span>
              / 5 Rating
            </span>

          </div>

        </div>


        <div style={styles.heroButtonBox}>

          <button
            onClick={() =>
              bookAppointment()
            }
            style={styles.mainButton}
          >
            📅 Book Appointment
          </button>

        </div>

      </section>


      {/* =========================
          HOSPITAL INFORMATION
      ========================= */}

      <section style={styles.infoSection}>

        <h2 style={styles.sectionTitle}>
          Hospital Information
        </h2>

        <div style={styles.infoGrid}>

          <div style={styles.infoCard}>

            <div style={styles.infoIcon}>
              🏥
            </div>

            <div>
              <strong>
                Hospital Type
              </strong>

              <p>
                {hospital.type}
              </p>
            </div>

          </div>


          <div style={styles.infoCard}>

            <div style={styles.infoIcon}>
              📍
            </div>

            <div>
              <strong>
                Location
              </strong>

              <p>
                {hospital.address}
              </p>
            </div>

          </div>


          <div style={styles.infoCard}>

            <div style={styles.infoIcon}>
              ⭐
            </div>

            <div>
              <strong>
                Rating
              </strong>

              <p>
                {hospital.rating} / 5
              </p>
            </div>

          </div>


          <div style={styles.infoCard}>

            <div style={styles.infoIcon}>
              🚑
            </div>

            <div>
              <strong>
                Emergency
              </strong>

              <p>
                {hospital.emergency
                  ? "Available 24×7"
                  : "Not Available"}
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* =========================
          DOCTORS SECTION
      ========================= */}

      <section style={styles.doctorSection}>

        <div style={styles.sectionHeader}>

          <div>

            <h2 style={styles.sectionTitle}>
              👨‍⚕️ Doctors at {hospital.name}
            </h2>

            <p style={styles.subtitle}>
              Choose a doctor and book your appointment.
            </p>

          </div>

          <span style={styles.doctorCount}>
            {doctors.length} Doctors
          </span>

        </div>


        {/* DOCTOR LIST */}

        {doctors.length > 0 ? (

          <div style={styles.doctorGrid}>

            {doctors.map((doctor) => (

              <div
                key={doctor.id}
                style={styles.doctorCard}
              >

                <div style={styles.doctorTop}>

                  <div style={styles.doctorAvatar}>
                    👨‍⚕️
                  </div>

                  <span style={styles.doctorRating}>
                    ⭐ {doctor.rating}
                  </span>

                </div>


                <h3 style={styles.doctorName}>
                  {doctor.name}
                </h3>


                <p style={styles.specialty}>
                  🩺 {doctor.specialty}
                </p>


                <p>
                  💼{" "}
                  <strong>
                    {doctor.experience}
                  </strong>{" "}
                  years experience
                </p>


                <p>
                  💰 Consultation Fee:{" "}
                  <strong>
                    ₹{doctor.consultationFee}
                  </strong>
                </p>


                <button
                  onClick={() =>
                    bookAppointment(doctor)
                  }
                  style={styles.doctorButton}
                >
                  📅 Book with Doctor
                </button>

              </div>

            ))}

          </div>

        ) : (

          <div style={styles.noDoctor}>

            <div>
              👨‍⚕️
            </div>

            <h3>
              Doctors information coming soon
            </h3>

            <p>
              इस hospital के doctors की जानकारी
              अभी available नहीं है।
            </p>

            <button
              onClick={() =>
                bookAppointment()
              }
              style={styles.mainButton}
            >
              📅 Book Appointment
            </button>

          </div>

        )}

      </section>


      {/* =========================
          CTA
      ========================= */}

      <section style={styles.cta}>

        <h2>
          Need Medical Assistance?
        </h2>

        <p>
          Book your appointment with
          {hospital.name} today.
        </p>

        <button
          onClick={() =>
            bookAppointment()
          }
          style={styles.ctaButton}
        >
          📅 Book Appointment Now
        </button>

      </section>

    </div>
  );
}


/* ==========================================
   STYLES
========================================== */

const styles = {

  container: {
    minHeight:
      "calc(100vh - 70px)",
    background: "#f0fdfa",
    padding: "25px",
  },


  topBar: {
    maxWidth: "1100px",
    margin: "0 auto 20px",
  },


  backButton: {
    padding: "10px 18px",
    background: "#ffffff",
    color: "#0f766e",
    border: "1px solid #0f766e",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },


  hero: {
    maxWidth: "1100px",
    margin: "0 auto",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    gap: "25px",
    flexWrap: "wrap",
    boxShadow:
      "0 8px 30px rgba(0,0,0,0.08)",
  },


  hospitalIcon: {
    fontSize: "80px",
  },


  heroContent: {
    flex: 1,
    minWidth: "280px",
  },


  badges: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "10px",
  },


  govBadge: {
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "700",
  },


  privateBadge: {
    background: "#dcfce7",
    color: "#15803d",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "700",
  },


  emergencyBadge: {
    background: "#fee2e2",
    color: "#dc2626",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "700",
  },


  title: {
    color: "#134e4a",
    margin: "10px 0",
  },


  location: {
    color: "#555",
    fontSize: "16px",
  },


  rating: {
    display: "flex",
    gap: "8px",
    alignItems: "center",
    marginTop: "12px",
  },


  heroButtonBox: {
    minWidth: "220px",
  },


  mainButton: {
    width: "100%",
    padding: "14px 20px",
    background: "#0f766e",
    color: "#ffffff",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "700",
  },


  infoSection: {
    maxWidth: "1100px",
    margin: "35px auto",
  },


  sectionTitle: {
    color: "#134e4a",
    marginBottom: "8px",
  },


  infoGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "18px",
    marginTop: "20px",
  },


  infoCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    display: "flex",
    gap: "15px",
    alignItems: "center",
    boxShadow:
      "0 4px 15px rgba(0,0,0,0.06)",
  },


  infoIcon: {
    fontSize: "30px",
  },


  doctorSection: {
    maxWidth: "1100px",
    margin: "45px auto",
  },


  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },


  subtitle: {
    color: "#666",
  },


  doctorCount: {
    background: "#ccfbf1",
    color: "#0f766e",
    padding: "8px 15px",
    borderRadius: "20px",
    fontWeight: "700",
  },


  doctorGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "22px",
    marginTop: "25px",
  },


  doctorCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "15px",
    boxShadow:
      "0 5px 20px rgba(0,0,0,0.07)",
  },


  doctorTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },


  doctorAvatar: {
    fontSize: "55px",
  },


  doctorRating: {
    fontWeight: "700",
  },


  doctorName: {
    color: "#134e4a",
    marginBottom: "8px",
  },


  specialty: {
    color: "#0f766e",
    fontWeight: "600",
  },


  doctorButton: {
    width: "100%",
    marginTop: "15px",
    padding: "12px",
    background: "#0f766e",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "700",
  },


  noDoctor: {
    background: "#ffffff",
    textAlign: "center",
    padding: "45px",
    borderRadius: "15px",
    marginTop: "25px",
  },


  cta: {
    maxWidth: "1100px",
    margin: "50px auto 0",
    background: "#0f766e",
    color: "#ffffff",
    textAlign: "center",
    padding: "45px 25px",
    borderRadius: "20px",
  },


  ctaButton: {
    marginTop: "15px",
    padding: "13px 25px",
    background: "#ffffff",
    color: "#0f766e",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "700",
  },


  message: {
    textAlign: "center",
    padding: "100px 20px",
  },


  loadingIcon: {
    fontSize: "60px",
  },


  errorIcon: {
    fontSize: "50px",
  },

};

export default HospitalDetails;
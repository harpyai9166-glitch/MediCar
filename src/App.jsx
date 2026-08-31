import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Hospitals from "./pages/Hospitals";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import Appointments from "./pages/Appointments";
import IndiaHospitals from "./pages/IndiaHospitals";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile"; // ✅ PROFILE ADDED


// =====================================================
// HOME PAGE
// =====================================================

function Home() {
  return (
    <div>

      {/* ================= HERO SECTION ================= */}

      <section style={styles.hero}>
        <div style={styles.heroContent}>

          <div style={styles.heroText}>

            <div style={styles.badge}>
              🏥 Trusted Healthcare Platform
            </div>

            <h1 style={styles.heroTitle}>
              Find the Best Healthcare
              <br />

              <span style={styles.highlight}>
                For You & Your Family
              </span>
            </h1>

            <p style={styles.heroDescription}>
              Find trusted hospitals and experienced doctors
              near you and book your appointment easily.
            </p>

            <div style={styles.heroButtons}>

              <a
                href="/hospitals"
                style={styles.primaryButton}
              >
                🏥 Find Hospitals
              </a>

              <a
                href="/doctors"
                style={styles.secondaryButton}
              >
                👨‍⚕️ Find Doctors
              </a>

            </div>

          </div>


          {/* ================= HERO CARD ================= */}

          <div style={styles.heroCard}>

            <div style={styles.doctorEmoji}>
              👨‍⚕️
            </div>

            <h2>
              Quality Healthcare
            </h2>

            <p>
              Expert doctors and trusted hospitals
              are just one click away.
            </p>


            <div style={styles.heroStats}>

              <div>
                <strong>100+</strong>
                <span>Doctors</span>
              </div>

              <div>
                <strong>50+</strong>
                <span>Hospitals</span>
              </div>

              <div>
                <strong>10K+</strong>
                <span>Patients</span>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section style={styles.section}>

        <h2 style={styles.sectionTitle}>
          Why Choose Medicare?
        </h2>

        <p style={styles.sectionSubtitle}>
          Making healthcare simple, trusted and accessible.
        </p>


        <div style={styles.features}>

          <div style={styles.featureCard}>

            <div style={styles.featureIcon}>
              🏥
            </div>

            <h3>
              Trusted Hospitals
            </h3>

            <p>
              Find reliable and well-rated hospitals
              for your healthcare needs.
            </p>

          </div>


          <div style={styles.featureCard}>

            <div style={styles.featureIcon}>
              👨‍⚕️
            </div>

            <h3>
              Expert Doctors
            </h3>

            <p>
              Connect with experienced doctors
              across different specialties.
            </p>

          </div>


          <div style={styles.featureCard}>

            <div style={styles.featureIcon}>
              📅
            </div>

            <h3>
              Easy Appointment
            </h3>

            <p>
              Book your appointment quickly
              with just a few clicks.
            </p>

          </div>

        </div>

      </section>


      {/* ================= INDIA HOSPITAL SEARCH ================= */}

      <section style={styles.indiaSection}>

        <h2 style={styles.indiaTitle}>
          🇮🇳 Find Hospitals Across India
        </h2>

        <p style={styles.indiaText}>
          Select your state and city to find
          hospitals near you.
        </p>

        <a
          href="/india-hospitals"
          style={styles.indiaButton}
        >
          🔎 Find Hospitals in India
        </a>

      </section>


      {/* ================= CTA SECTION ================= */}

      <section style={styles.cta}>

        <h2>
          Need Medical Assistance?
        </h2>

        <p>
          Find a doctor or hospital and book
          your appointment today.
        </p>

        <a
          href="/appointment"
          style={styles.ctaButton}
        >
          📅 Book Appointment
        </a>

      </section>

    </div>
  );
}


// =====================================================
// APP
// =====================================================

function App() {

  return (

    <BrowserRouter>

      {/* ================= NAVBAR ================= */}

      <Navbar />


      {/* ================= ROUTES ================= */}

      <Routes>

        {/* ================= HOME ================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* ================= HOSPITALS ================= */}

        <Route
          path="/hospitals"
          element={<Hospitals />}
        />


        {/* ================= DOCTORS ================= */}

        <Route
          path="/doctors"
          element={<Doctors />}
        />


        {/* ================= APPOINTMENT ================= */}

        <Route
          path="/appointment"
          element={<Appointment />}
        />


        {/* ================= MY APPOINTMENTS ================= */}

        <Route
          path="/appointments"
          element={<Appointments />}
        />


        {/* ================= INDIA HOSPITALS ================= */}

        <Route
          path="/india-hospitals"
          element={<IndiaHospitals />}
        />


        {/* ================= REGISTRATION ================= */}

        <Route
          path="/register"
          element={<Register />}
        />


        {/* ================= LOGIN ================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* ================= PROFILE ================= */}

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>
  );
}


// =====================================================
// STYLES
// =====================================================

const styles = {

  /* ================= HERO ================= */

  hero: {
    background:
      "linear-gradient(135deg, #ecfeff, #f0fdfa)",

    minHeight: "520px",

    padding: "70px 30px",

    display: "flex",

    alignItems: "center",
  },


  heroContent: {

    maxWidth: "1100px",

    width: "100%",

    margin: "0 auto",

    display: "flex",

    alignItems: "center",

    justifyContent: "space-between",

    gap: "50px",

    flexWrap: "wrap",
  },


  heroText: {

    flex: "1",

    minWidth: "300px",
  },


  badge: {

    display: "inline-block",

    background: "#ccfbf1",

    color: "#0f766e",

    padding: "8px 15px",

    borderRadius: "20px",

    fontSize: "14px",

    fontWeight: "600",

    marginBottom: "20px",
  },


  heroTitle: {

    fontSize: "48px",

    lineHeight: "1.15",

    color: "#134e4a",

    margin: "0 0 20px 0",
  },


  highlight: {

    color: "#0f766e",
  },


  heroDescription: {

    fontSize: "18px",

    lineHeight: "1.7",

    color: "#555",

    maxWidth: "600px",

    marginBottom: "30px",
  },


  heroButtons: {

    display: "flex",

    gap: "15px",

    flexWrap: "wrap",
  },


  primaryButton: {

    textDecoration: "none",

    background: "#0f766e",

    color: "#ffffff",

    padding: "14px 24px",

    borderRadius: "8px",

    fontWeight: "600",
  },


  secondaryButton: {

    textDecoration: "none",

    background: "#ffffff",

    color: "#0f766e",

    padding: "14px 24px",

    borderRadius: "8px",

    fontWeight: "600",

    border: "2px solid #0f766e",
  },


  /* ================= HERO CARD ================= */

  heroCard: {

    width: "320px",

    background: "#ffffff",

    padding: "35px",

    borderRadius: "20px",

    textAlign: "center",

    boxShadow:
      "0 10px 30px rgba(0,0,0,0.10)",
  },


  doctorEmoji: {

    fontSize: "80px",

    marginBottom: "10px",
  },


  heroStats: {

    display: "flex",

    justifyContent: "space-between",

    marginTop: "25px",

    borderTop: "1px solid #eee",

    paddingTop: "20px",
  },


  /* ================= WHY CHOOSE ================= */

  section: {

    padding: "70px 30px",

    background: "#ffffff",

    textAlign: "center",
  },


  sectionTitle: {

    color: "#134e4a",

    fontSize: "32px",

    marginBottom: "10px",
  },


  sectionSubtitle: {

    color: "#666",

    marginBottom: "40px",
  },


  features: {

    maxWidth: "1100px",

    margin: "0 auto",

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",

    gap: "25px",
  },


  featureCard: {

    padding: "30px",

    borderRadius: "15px",

    background: "#f0fdfa",

    boxShadow:
      "0 4px 15px rgba(0,0,0,0.06)",
  },


  featureIcon: {

    fontSize: "45px",

    marginBottom: "10px",
  },


  /* ================= INDIA SECTION ================= */

  indiaSection: {

    padding: "70px 30px",

    textAlign: "center",

    background:
      "linear-gradient(135deg, #f0fdfa, #ecfeff)",
  },


  indiaTitle: {

    color: "#134e4a",

    fontSize: "32px",

    marginBottom: "10px",
  },


  indiaText: {

    color: "#666",

    fontSize: "17px",

    marginBottom: "25px",
  },


  indiaButton: {

    display: "inline-block",

    textDecoration: "none",

    background: "#0f766e",

    color: "#ffffff",

    padding: "14px 25px",

    borderRadius: "8px",

    fontWeight: "600",
  },


  /* ================= CTA ================= */

  cta: {

    background: "#0f766e",

    color: "#ffffff",

    textAlign: "center",

    padding: "60px 30px",
  },


  ctaButton: {

    display: "inline-block",

    marginTop: "20px",

    padding: "13px 25px",

    background: "#ffffff",

    color: "#0f766e",

    textDecoration: "none",

    borderRadius: "8px",

    fontWeight: "600",
  },

};


export default App;
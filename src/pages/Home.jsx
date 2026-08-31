import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-badge">
            🏥 Trusted Healthcare Platform
          </span>

          <h1>
            Find the Right
            <span> Doctor & Hospital</span>
            <br />
            Near You
          </h1>

          <p>
            Search trusted doctors, hospitals and healthcare services
            easily. Your health deserves the best care.
          </p>

          <div className="home-search">

            <div className="search-field">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search doctors, hospitals..."
              />
            </div>

            <div className="search-field location-field">
              <span>📍</span>
              <input
                type="text"
                placeholder="Enter city"
              />
            </div>

            <Link to="/doctors" className="search-btn">
              Search
            </Link>

          </div>

          <div className="quick-links">
            <span>Popular:</span>

            <Link to="/doctors">Cardiologist</Link>
            <Link to="/doctors">Dentist</Link>
            <Link to="/doctors">Neurologist</Link>
            <Link to="/hospitals">Hospitals</Link>
          </div>

        </div>

        <div className="hero-visual">

          <div className="doctor-card">

            <div className="doctor-avatar">
              👨‍⚕️
            </div>

            <div>
              <h3>Dr. Rahul Sharma</h3>
              <p>Senior Cardiologist</p>

              <div className="doctor-rating">
                ⭐ 4.9
                <span> (120+ Reviews)</span>
              </div>
            </div>

          </div>

          <div className="floating-card patients-card">

            <div className="small-icon">
              👥
            </div>

            <div>
              <strong>10K+</strong>
              <span>Happy Patients</span>
            </div>

          </div>

          <div className="floating-card verified-card">

            <div className="check-icon">
              ✓
            </div>

            <div>
              <strong>100%</strong>
              <span>Verified Doctors</span>
            </div>

          </div>

        </div>
      </section>

      {/* ================= STATS ================= */}

      <section className="stats-section">

        <div className="stat-box">
          <span>👨‍⚕️</span>

          <div>
            <h2>500+</h2>
            <p>Expert Doctors</p>
          </div>
        </div>

        <div className="stat-box">
          <span>🏥</span>

          <div>
            <h2>200+</h2>
            <p>Hospitals</p>
          </div>
        </div>

        <div className="stat-box">
          <span>😊</span>

          <div>
            <h2>10K+</h2>
            <p>Happy Patients</p>
          </div>
        </div>

        <div className="stat-box">
          <span>⭐</span>

          <div>
            <h2>4.8/5</h2>
            <p>Average Rating</p>
          </div>
        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="services-section">

        <div className="section-heading">

          <span>OUR SERVICES</span>

          <h2>
            Healthcare Made
            <strong> Simple & Easy</strong>
          </h2>

          <p>
            Everything you need to find the best healthcare
            professionals in one place.
          </p>

        </div>

        <div className="service-grid">

          <div className="service-card">

            <div className="service-icon">
              👨‍⚕️
            </div>

            <h3>Find Doctors</h3>

            <p>
              Find experienced and verified doctors
              across different specialties.
            </p>

            <Link to="/doctors">
              Find Doctors →
            </Link>

          </div>

          <div className="service-card">

            <div className="service-icon">
              🏥
            </div>

            <h3>Find Hospitals</h3>

            <p>
              Discover trusted hospitals and healthcare
              centers near your location.
            </p>

            <Link to="/hospitals">
              Find Hospitals →
            </Link>

          </div>

          <div className="service-card">

            <div className="service-icon">
              📅
            </div>

            <h3>Book Appointment</h3>

            <p>
              Book your appointment quickly and get
              quality healthcare without waiting.
            </p>

            <Link to="/appointment">
              Book Now →
            </Link>

          </div>

          <div className="service-card">

            <div className="service-icon">
              🚑
            </div>

            <h3>Emergency Care</h3>

            <p>
              Quickly find nearby hospitals for
              urgent medical assistance.
            </p>

            <Link to="/hospitals">
              Get Help →
            </Link>

          </div>

        </div>

      </section>

      {/* ================= WHY MEDICARE ================= */}

      <section className="why-section">

        <div className="why-content">

          <span className="section-label">
            WHY CHOOSE MEDICARE
          </span>

          <h2>
            Your Health,
            <br />
            <span>Our Priority</span>
          </h2>

          <p>
            MediCare helps you connect with trusted healthcare
            professionals and hospitals so you can make better
            healthcare decisions.
          </p>

          <div className="features">

            <div className="feature">
              <div>✓</div>
              <span>Verified Doctors & Hospitals</span>
            </div>

            <div className="feature">
              <div>✓</div>
              <span>Easy Appointment Booking</span>
            </div>

            <div className="feature">
              <div>✓</div>
              <span>Trusted Patient Reviews</span>
            </div>

            <div className="feature">
              <div>✓</div>
              <span>Healthcare Services in One Place</span>
            </div>

          </div>

          <Link to="/doctors" className="primary-btn">
            Explore Doctors
          </Link>

        </div>

        <div className="why-visual">

          <div className="medical-circle">
            🩺
          </div>

          <div className="experience-card">
            <strong>10+</strong>
            <span>Years of Healthcare Experience</span>
          </div>

          <div className="trust-card">
            ⭐

            <div>
              <strong>4.8 / 5</strong>
              <span>Patient Satisfaction</span>
            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="cta-section">

        <div>

          <span>TAKE CARE OF YOUR HEALTH</span>

          <h2>
            Find the healthcare
            <br />
            you deserve.
          </h2>

          <p>
            Search doctors and hospitals and book your
            appointment today.
          </p>

        </div>

        <div className="cta-buttons">

          <Link to="/doctors" className="cta-primary">
            Find a Doctor
          </Link>

          <Link to="/hospitals" className="cta-secondary">
            Explore Hospitals
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;
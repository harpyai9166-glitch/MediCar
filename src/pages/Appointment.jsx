import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

function Appointment() {
  // URL से hospital और doctor की जानकारी लेने के लिए
  const [searchParams] = useSearchParams();

  // Appointment form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    hospital: "",
    doctor: "",
    date: "",
    message: "",
  });

  // Hospitals और Doctors
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);

  // Loading
  const [loading, setLoading] = useState(true);

  // Error
  const [error, setError] = useState("");

  // ==============================
  // PAGE LOAD
  // ==============================

  useEffect(() => {
    fetchData();
  }, []);

  // ==============================
  // HOSPITALS + DOCTORS FETCH
  // ==============================

  const fetchData = async () => {
    try {
      const [hospitalResponse, doctorResponse] =
        await Promise.all([
          axios.get("http://localhost:5000/hospitals"),
          axios.get("http://localhost:5000/doctors"),
        ]);

      // Hospitals save
      setHospitals(hospitalResponse.data);

      // Doctors save
      setDoctors(doctorResponse.data);

      // URL से Hospital लेना
      const selectedHospital =
        searchParams.get("hospital");

      // URL से Doctor लेना
      const selectedDoctor =
        searchParams.get("doctor");

      // Hospital या Doctor URL में आया है
      if (selectedHospital || selectedDoctor) {
        setFormData((previous) => ({
          ...previous,

          hospital:
            selectedHospital || previous.hospital,

          doctor:
            selectedDoctor || previous.doctor,
        }));
      }

    } catch (error) {
      console.error("API Error:", error);

      setError(
        "Hospitals aur doctors data load nahi ho paya."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // FORM INPUT CHANGE
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    // अगर Hospital change हुआ
    // तो Doctor reset होगा
    if (name === "hospital") {
      setFormData({
        ...formData,
        hospital: value,
        doctor: "",
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ==============================
  // FILTER DOCTORS
  // ==============================

  const filteredDoctors = formData.hospital
    ? doctors.filter(
        (doctor) =>
          doctor.hospital === formData.hospital
      )
    : [];

  // ==============================
  // SUBMIT APPOINTMENT
  // ==============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Hospital validation
    if (!formData.hospital) {
      alert("Please select a hospital.");
      return;
    }

    // Doctor validation
    if (!formData.doctor) {
      alert("Please select a doctor.");
      return;
    }

    try {
      // Database में appointment save
      const response = await axios.post(
        "http://localhost:5000/appointments",
        formData
      );

      console.log(
        "Appointment saved:",
        response.data
      );

      // Success message
      alert(
        "Appointment booked successfully! ✅"
      );

      // Form reset
      setFormData({
        name: "",
        email: "",
        phone: "",
        hospital: "",
        doctor: "",
        date: "",
        message: "",
      });

    } catch (error) {
      console.error(
        "Appointment Error:",
        error
      );

      alert(
        "Appointment book nahi ho paya ❌"
      );
    }
  };

  // ==============================
  // TODAY DATE
  // ==============================

  const today = new Date()
    .toISOString()
    .split("T")[0];

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div style={styles.message}>
        Loading hospitals and doctors...
      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div style={styles.message}>
        {error}
      </div>
    );
  }

  // ==============================
  // PAGE
  // ==============================

  return (
    <div style={styles.container}>

      <div style={styles.formBox}>

        {/* Heading */}

        <h1 style={styles.heading}>
          📅 Book Appointment
        </h1>

        <p style={styles.subtitle}>
          Fill the form below to book your
          appointment.
        </p>

        <form onSubmit={handleSubmit}>

          {/* ================= NAME ================= */}

          <label style={styles.label}>
            Full Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* ================= EMAIL ================= */}

          <label style={styles.label}>
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* ================= PHONE ================= */}

          <label style={styles.label}>
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
            style={styles.input}
          />

          {/* ================= HOSPITAL ================= */}

          <label style={styles.label}>
            Select Hospital
          </label>

          <select
            name="hospital"
            value={formData.hospital}
            onChange={handleChange}
            required
            style={styles.input}
          >

            <option value="">
              Select Hospital
            </option>

            {hospitals.map((hospital) => (
              <option
                key={hospital.id}
                value={hospital.name}
              >
                {hospital.name}
              </option>
            ))}

          </select>

          {/* ================= DOCTOR ================= */}

          <label style={styles.label}>
            Select Doctor
          </label>

          <select
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            required
            disabled={!formData.hospital}
            style={{
              ...styles.input,

              backgroundColor:
                !formData.hospital
                  ? "#f3f4f6"
                  : "#ffffff",

              cursor:
                !formData.hospital
                  ? "not-allowed"
                  : "pointer",
            }}
          >

            <option value="">
              {formData.hospital
                ? "Select Doctor"
                : "First Select Hospital"}
            </option>

            {filteredDoctors.map((doctor) => (
              <option
                key={doctor.id}
                value={doctor.name}
              >
                {doctor.name}
              </option>
            ))}

          </select>

          {/* No Doctor */}

          {formData.hospital &&
            filteredDoctors.length === 0 && (
              <p style={styles.noDoctor}>
                इस hospital के लिए कोई doctor
                available नहीं है।
              </p>
            )}

          {/* ================= DATE ================= */}

          <label style={styles.label}>
            Appointment Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            required
            style={styles.input}
          />

          {/* ================= MESSAGE ================= */}

          <label style={styles.label}>
            Problem / Message
          </label>

          <textarea
            name="message"
            placeholder="Describe your problem (Optional)"
            value={formData.message}
            onChange={handleChange}
            rows="4"
            style={styles.input}
          />

          {/* ================= BUTTON ================= */}

          <button
            type="submit"
            style={styles.button}
          >
            📅 Confirm Appointment
          </button>

        </form>

      </div>

    </div>
  );
}


// ==========================================
// STYLES
// ==========================================

const styles = {

  container: {
    minHeight:
      "calc(100vh - 75px)",

    background:
      "#f0fdfa",

    padding:
      "50px 20px",
  },

  formBox: {
    maxWidth:
      "550px",

    margin:
      "0 auto",

    background:
      "#ffffff",

    padding:
      "35px",

    borderRadius:
      "15px",

    boxShadow:
      "0 5px 20px rgba(0,0,0,0.1)",
  },

  heading: {
    textAlign:
      "center",

    color:
      "#0f766e",

    marginBottom:
      "10px",
  },

  subtitle: {
    textAlign:
      "center",

    color:
      "#666",

    marginBottom:
      "25px",
  },

  label: {
    display:
      "block",

    marginBottom:
      "6px",

    color:
      "#333",

    fontWeight:
      "600",

    fontSize:
      "14px",
  },

  input: {
    width:
      "100%",

    padding:
      "12px",

    marginBottom:
      "15px",

    border:
      "1px solid #ddd",

    borderRadius:
      "8px",

    fontSize:
      "15px",

    boxSizing:
      "border-box",

    outline:
      "none",
  },

  noDoctor: {
    color:
      "#dc2626",

    fontSize:
      "14px",

    marginTop:
      "-8px",

    marginBottom:
      "15px",
  },

  button: {
    width:
      "100%",

    padding:
      "13px",

    background:
      "#0f766e",

    color:
      "#ffffff",

    border:
      "none",

    borderRadius:
      "8px",

    fontSize:
      "16px",

    fontWeight:
      "600",

    cursor:
      "pointer",
  },

  message: {
    textAlign:
      "center",

    padding:
      "100px 20px",

    fontSize:
      "20px",
  },

};

export default Appointment;
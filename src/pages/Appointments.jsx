import { useEffect, useState } from "react";
import axios from "axios";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==============================
  // FETCH APPOINTMENTS
  // ==============================

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/appointments"
      );

      setAppointments(response.data);
    } catch (error) {
      console.error("Appointment Error:", error);

      setError("Appointments load nahi ho paye.");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // DELETE APPOINTMENT
  // ==============================

  const deleteAppointment = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/appointments/${id}`
      );

      setAppointments((currentAppointments) =>
        currentAppointments.filter(
          (appointment) => appointment.id !== id
        )
      );

      alert("Appointment deleted successfully! ✅");
    } catch (error) {
      console.error("Delete Error:", error);

      alert("Appointment delete nahi ho paya ❌");
    }
  };

  // ==============================
  // FORMAT DATE
  // ==============================

  const formatDate = (date) => {
    if (!date) {
      return "Not selected";
    }

    const formattedDate = new Date(date);

    if (isNaN(formattedDate.getTime())) {
      return "Invalid date";
    }

    return formattedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // ==============================
  // LOADING
  // ==============================

  if (loading) {
    return (
      <div style={styles.message}>
        Loading appointments...
      </div>
    );
  }

  // ==============================
  // ERROR
  // ==============================

  if (error) {
    return (
      <div style={styles.message}>
        ❌ {error}
      </div>
    );
  }

  // ==============================
  // PAGE
  // ==============================

  return (
    <div style={styles.container}>

      {/* ================= HEADER ================= */}

      <div style={styles.header}>
        <h1 style={styles.heading}>
          📋 My Appointments
        </h1>

        <p style={styles.subtitle}>
          View and manage your booked appointments.
        </p>
      </div>

      {/* ================= NO APPOINTMENT ================= */}

      {appointments.length === 0 ? (
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>
            📅
          </div>

          <h2>
            No Appointments Found
          </h2>

          <p>
            You have not booked any appointment yet.
          </p>
        </div>
      ) : (

        /* ================= APPOINTMENT GRID ================= */

        <div style={styles.grid}>

          {appointments.map((appointment) => (

            <div
              key={appointment.id}
              style={styles.card}
            >

              {/* STATUS */}

              <div style={styles.status}>
                ✅ Appointment Confirmed
              </div>

              {/* PATIENT */}

              <h2 style={styles.patient}>
                👤 {appointment.name}
              </h2>

              {/* INFORMATION */}

              <div style={styles.info}>

                <p>
                  📧 <strong>Email:</strong>{" "}
                  {appointment.email}
                </p>

                <p>
                  📞 <strong>Phone:</strong>{" "}
                  {appointment.phone}
                </p>

                <p>
                  🏥 <strong>Hospital:</strong>{" "}
                  {appointment.hospital}
                </p>

                <p>
                  👨‍⚕️ <strong>Doctor:</strong>{" "}
                  {appointment.doctor}
                </p>

                <p>
                  📅 <strong>Appointment Date:</strong>{" "}
                  {formatDate(appointment.date)}
                </p>

                {appointment.message && (
                  <p>
                    📝 <strong>Problem:</strong>{" "}
                    {appointment.message}
                  </p>
                )}

              </div>

              {/* DELETE BUTTON */}

              <button
                onClick={() =>
                  deleteAppointment(
                    appointment.id
                  )
                }
                style={styles.deleteButton}
              >
                🗑️ Delete Appointment
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}


// ==========================================
// STYLES
// ==========================================

const styles = {

  // MAIN PAGE
  container: {
    width: "100%",
    minHeight: "calc(100vh - 75px)",
    background: "#f0fdfa",
    padding: "50px 30px",
    boxSizing: "border-box",
  },

  // HEADER
  header: {
    width: "100%",
    textAlign: "center",
    marginBottom: "45px",
  },

  heading: {
    color: "#0f766e",
    fontSize: "48px",
    margin: "0 0 10px",
  },

  subtitle: {
    color: "#666",
    fontSize: "18px",
    margin: "0",
  },

  // ==============================
  // APPOINTMENT GRID
  // ==============================

  grid: {
    width: "100%",
    maxWidth: "1400px",
    margin: "0 auto",

    display: "grid",

    gridTemplateColumns:
      "repeat(auto-fit, minmax(420px, 1fr))",

    gap: "30px",

    boxSizing: "border-box",
  },

  // ==============================
  // CARD
  // ==============================

  card: {
    width: "100%",
    boxSizing: "border-box",

    background: "#ffffff",

    padding: "30px",

    borderRadius: "18px",

    boxShadow:
      "0 5px 20px rgba(0,0,0,0.10)",
  },

  // ==============================
  // STATUS
  // ==============================

  status: {
    display: "block",

    width: "fit-content",

    margin: "0 auto 20px",

    background: "#dcfce7",

    color: "#166534",

    padding: "9px 16px",

    borderRadius: "20px",

    fontSize: "14px",

    fontWeight: "600",
  },

  // ==============================
  // PATIENT
  // ==============================

  patient: {
    color: "#0f766e",

    textAlign: "center",

    fontSize: "28px",

    marginBottom: "25px",
  },

  // ==============================
  // INFO
  // ==============================

  info: {
    color: "#444",

    lineHeight: "1.7",

    fontSize: "16px",
  },

  // ==============================
  // DELETE
  // ==============================

  deleteButton: {
    width: "100%",

    marginTop: "25px",

    padding: "13px",

    background: "#dc2626",

    color: "#ffffff",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer",

    fontWeight: "600",

    fontSize: "15px",
  },

  // ==============================
  // EMPTY
  // ==============================

  empty: {
    width: "100%",

    maxWidth: "600px",

    margin: "50px auto",

    background: "#ffffff",

    padding: "50px",

    borderRadius: "18px",

    textAlign: "center",

    boxShadow:
      "0 5px 20px rgba(0,0,0,0.08)",

    boxSizing: "border-box",
  },

  emptyIcon: {
    fontSize: "60px",

    marginBottom: "15px",
  },

  // ==============================
  // LOADING / ERROR
  // ==============================

  message: {
    width: "100%",

    minHeight: "calc(100vh - 75px)",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    textAlign: "center",

    padding: "50px 20px",

    fontSize: "20px",

    boxSizing: "border-box",
  },
};

export default Appointments;
import { useState, useEffect } from "react";
import axios from "axios";

// Live fallback data agar backend/json-server connect na ho
const defaultDoctors = [
  {
    id: 1,
    name: "Dr. Raj Sharma",
    specialty: "Cardiologist",
    city: "Alwar",
    rating: 4.9,
    experience: "12+ Years",
    image: "👨‍⚕️",
    verified: true
  },
  {
    id: 2,
    name: "Dr. Priya Mehta",
    specialty: "Neurologist",
    city: "Jaipur",
    rating: 4.8,
    experience: "10+ Years",
    image: "👩‍⚕️",
    verified: true
  },
  {
    id: 3,
    name: "Dr. Amit Solanki",
    specialty: "Cardiologist",
    city: "Delhi",
    rating: 4.7,
    experience: "8+ Years",
    image: "👨‍⚕️",
    verified: true
  },
  {
    id: 4,
    name: "Dr. Neha Sharma",
    specialty: "Gynecologist",
    city: "Alwar",
    rating: 4.9,
    experience: "14+ Years",
    image: "👩‍⚕️",
    verified: true
  },
  {
    id: 5,
    name: "Dr. Vikram Singh",
    specialty: "Orthopedic",
    city: "Jaipur",
    rating: 4.6,
    experience: "9+ Years",
    image: "👨‍⚕️",
    verified: true
  },
  {
    id: 6,
    name: "Dr. Pooja Verma",
    specialty: "General Physician",
    city: "Delhi",
    rating: 4.8,
    experience: "7+ Years",
    image: "👩‍⚕️",
    verified: true
  }
];

function Doctors() {
  const [doctors, setDoctors] = useState(defaultDoctors);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // API try karega, agar fail hua toh defaultDoctors hi rahenge
    axios
      .get("http://localhost:5000/doctors")
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setDoctors(res.data);
        }
      })
      .catch(() => {
        setDoctors(defaultDoctors);
      });
  }, []);

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (doc.city && doc.city.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 20px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "35px" }}>
        <span style={{ background: "#ccfbf1", color: "#0f766e", padding: "6px 14px", borderRadius: "20px", fontSize: "13px", fontWeight: "600" }}>
          👨‍⚕️ Trusted Healthcare Professionals
        </span>
        <h1 style={{ color: "#134e4a", fontSize: "36px", margin: "15px 0 10px 0" }}>
          Find the Right <span style={{ color: "#0f766e" }}>Doctor for You</span>
        </h1>
        <p style={{ color: "#64748b" }}>
          Find experienced doctors by specialty, hospital or city.
        </p>

        {/* Search Bar */}
        <div style={{ maxWidth: "550px", margin: "25px auto 0 auto", position: "relative" }}>
          <input
            type="text"
            placeholder="Search doctor, specialty, or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "14px 20px",
              borderRadius: "30px",
              border: "1.5px solid #ccfbf1",
              outline: "none",
              fontSize: "15px",
              boxShadow: "0 4px 15px rgba(15, 118, 110, 0.08)",
              boxSizing: "border-box"
            }}
          />
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "center",
              gap: "15px"
            }}
          >
            <div style={{ fontSize: "40px", background: "#f0fdfa", padding: "10px", borderRadius: "12px" }}>
              {doc.image || "👨‍⚕️"}
            </div>
            <div>
              <h3 style={{ margin: "0 0 4px 0", color: "#134e4a", fontSize: "17px" }}>{doc.name}</h3>
              <p style={{ margin: "0", color: "#0f766e", fontWeight: "600", fontSize: "14px" }}>{doc.specialty}</p>
              <p style={{ margin: "4px 0 0 0", color: "#64748b", fontSize: "13px" }}>📍 {doc.city || "Alwar"}</p>
              <div style={{ marginTop: "6px", fontSize: "13px", color: "#f59e0b", fontWeight: "600" }}>
                ⭐ {doc.rating} <span style={{ color: "#94a3b8", fontWeight: "normal" }}>({doc.experience || "Verified"})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function IndiaHospitals() {
  const navigate = useNavigate();

  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  // =========================================
  // INDIA STATES + CITIES
  // =========================================

  const data = {
    Rajasthan: [
      "Alwar",
      "Jaipur",
      "Jodhpur",
      "Kota",
      "Udaipur",
      "Ajmer",
      "Bikaner",
      "Bharatpur",
      "Sikar",
      "Bhilwara",
      "Sri Ganganagar",
      "Hanumangarh",
      "Churu",
      "Jhunjhunu",
      "Pali",
      "Barmer",
      "Jaisalmer",
      "Nagaur",
      "Tonk",
      "Dausa",
      "Karauli",
      "Dholpur",
      "Sawai Madhopur",
      "Bundi",
      "Chittorgarh",
      "Rajsamand",
      "Banswara",
      "Dungarpur",
      "Pratapgarh",
      "Jhalawar",
      "Baran",
    ],

    Delhi: [
      "New Delhi",
      "North Delhi",
      "South Delhi",
      "East Delhi",
      "West Delhi",
      "Central Delhi",
      "North East Delhi",
      "North West Delhi",
      "South East Delhi",
      "South West Delhi",
      "Shahdara",
    ],

    Maharashtra: [
      "Mumbai",
      "Pune",
      "Nagpur",
      "Nashik",
      "Thane",
      "Aurangabad",
      "Navi Mumbai",
      "Kolhapur",
      "Solapur",
      "Amravati",
      "Nanded",
      "Sangli",
    ],

    Gujarat: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Bhavnagar",
      "Jamnagar",
      "Gandhinagar",
      "Junagadh",
      "Anand",
      "Bharuch",
      "Vapi",
      "Navsari",
    ],

    Haryana: [
      "Gurugram",
      "Faridabad",
      "Panipat",
      "Ambala",
      "Hisar",
      "Rohtak",
      "Karnal",
      "Sonipat",
      "Panchkula",
      "Yamunanagar",
      "Bhiwani",
      "Rewari",
    ],

    Punjab: [
      "Amritsar",
      "Ludhiana",
      "Jalandhar",
      "Patiala",
      "Bathinda",
      "Mohali",
      "Pathankot",
      "Hoshiarpur",
      "Moga",
      "Firozpur",
    ],

    UttarPradesh: [
      "Lucknow",
      "Noida",
      "Ghaziabad",
      "Agra",
      "Kanpur",
      "Varanasi",
      "Prayagraj",
      "Meerut",
      "Gorakhpur",
      "Bareilly",
      "Aligarh",
      "Mathura",
      "Moradabad",
      "Saharanpur",
    ],

    MadhyaPradesh: [
      "Bhopal",
      "Indore",
      "Gwalior",
      "Jabalpur",
      "Ujjain",
      "Sagar",
      "Rewa",
      "Satna",
      "Ratlam",
      "Dewas",
    ],

    Bihar: [
      "Patna",
      "Gaya",
      "Muzaffarpur",
      "Bhagalpur",
      "Darbhanga",
      "Purnia",
      "Ara",
      "Begusarai",
    ],

    WestBengal: [
      "Kolkata",
      "Howrah",
      "Durgapur",
      "Siliguri",
      "Asansol",
      "Bardhaman",
    ],

    Karnataka: [
      "Bengaluru",
      "Mysuru",
      "Mangaluru",
      "Hubli",
      "Belagavi",
      "Dharwad",
      "Ballari",
      "Shivamogga",
      "Tumakuru",
    ],

    TamilNadu: [
      "Chennai",
      "Coimbatore",
      "Madurai",
      "Tiruchirappalli",
      "Salem",
      "Tirunelveli",
      "Erode",
      "Vellore",
      "Thoothukudi",
    ],

    Telangana: [
      "Hyderabad",
      "Warangal",
      "Nizamabad",
      "Karimnagar",
      "Khammam",
      "Ramagundam",
    ],

    AndhraPradesh: [
      "Visakhapatnam",
      "Vijayawada",
      "Guntur",
      "Tirupati",
      "Nellore",
      "Kurnool",
      "Rajahmundry",
      "Kadapa",
    ],

    Kerala: [
      "Thiruvananthapuram",
      "Kochi",
      "Kozhikode",
      "Kollam",
      "Thrissur",
      "Kannur",
      "Alappuzha",
      "Kottayam",
    ],

    Odisha: [
      "Bhubaneswar",
      "Cuttack",
      "Rourkela",
      "Berhampur",
      "Puri",
      "Sambalpur",
      "Balasore",
    ],

    Jharkhand: [
      "Ranchi",
      "Jamshedpur",
      "Dhanbad",
      "Bokaro",
      "Deoghar",
      "Hazaribagh",
    ],

    Chhattisgarh: [
      "Raipur",
      "Bhilai",
      "Bilaspur",
      "Korba",
      "Durg",
      "Rajnandgaon",
    ],

    Uttarakhand: [
      "Dehradun",
      "Haridwar",
      "Rishikesh",
      "Haldwani",
      "Roorkee",
      "Nainital",
    ],

    HimachalPradesh: [
      "Shimla",
      "Dharamshala",
      "Solan",
      "Mandi",
      "Kullu",
      "Hamirpur",
    ],

    Goa: [
      "Panaji",
      "Margao",
      "Vasco da Gama",
      "Mapusa",
    ],
  };

  // =========================================
  // STATE CHANGE
  // =========================================

  const handleStateChange = (e) => {
    setState(e.target.value);
    setCity("");
  };

  // =========================================
  // SEARCH
  // =========================================

  const handleSearch = () => {
    if (!state) {
      alert("Please select a state.");
      return;
    }

    if (!city) {
      alert("Please select a city.");
      return;
    }

    // URL encode kar rahe hain taaki spaces properly work karein
    navigate(
      `/hospitals?state=${encodeURIComponent(
        state
      )}&city=${encodeURIComponent(city)}`
    );
  };

  return (
    <div style={styles.container}>

      {/* ================= HEADER ================= */}

      <div style={styles.header}>

        <div style={styles.icon}>
          🇮🇳
        </div>

        <h1 style={styles.title}>
          Find Hospitals Across India
        </h1>

        <p style={styles.subtitle}>
          Select your state and city to find
          hospitals near you.
        </p>

      </div>


      {/* ================= SEARCH BOX ================= */}

      <div style={styles.searchBox}>

        {/* STATE */}

        <div style={styles.field}>

          <label style={styles.label}>
            Select State
          </label>

          <select
            value={state}
            onChange={handleStateChange}
            style={styles.select}
          >

            <option value="">
              Select State
            </option>

            {Object.keys(data).map((stateName) => (

              <option
                key={stateName}
                value={stateName}
              >
                {stateName}
              </option>

            ))}

          </select>

        </div>


        {/* CITY */}

        <div style={styles.field}>

          <label style={styles.label}>
            Select City
          </label>

          <select
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
            disabled={!state}
            style={{
              ...styles.select,

              backgroundColor: !state
                ? "#f3f4f6"
                : "#ffffff",

              cursor: !state
                ? "not-allowed"
                : "pointer",
            }}
          >

            <option value="">
              {state
                ? "Select City"
                : "First Select State"}
            </option>

            {state &&
              data[state]?.map((cityName) => (

                <option
                  key={cityName}
                  value={cityName}
                >
                  {cityName}
                </option>

              ))}

          </select>

        </div>


        {/* SEARCH BUTTON */}

        <button
          onClick={handleSearch}
          style={styles.button}
        >
          🔎 Search Hospitals
        </button>

      </div>


      {/* ================= INFORMATION ================= */}

      <div style={styles.info}>

        <div style={styles.infoCard}>

          <div style={styles.infoIcon}>
            🏥
          </div>

          <h3>
            Government & Private
          </h3>

          <p>
            Find hospitals from both government
            and private healthcare providers.
          </p>

        </div>


        <div style={styles.infoCard}>

          <div style={styles.infoIcon}>
            📍
          </div>

          <h3>
            Search by City
          </h3>

          <p>
            Select your state and city to find
            nearby hospitals.
          </p>

        </div>


        <div style={styles.infoCard}>

          <div style={styles.infoIcon}>
            📅
          </div>

          <h3>
            Easy Appointment
          </h3>

          <p>
            Select a hospital and book your
            appointment easily.
          </p>

        </div>

      </div>

    </div>
  );
}


/* =================================================
   STYLES
================================================= */

const styles = {

  container: {
    minHeight: "calc(100vh - 75px)",
    background: "#f0fdfa",
    padding: "60px 20px",
  },

  header: {
    textAlign: "center",
    marginBottom: "40px",
  },

  icon: {
    fontSize: "55px",
    marginBottom: "10px",
  },

  title: {
    color: "#134e4a",
    fontSize: "38px",
    marginBottom: "10px",
  },

  subtitle: {
    color: "#666",
    fontSize: "17px",
  },

  searchBox: {
    maxWidth: "850px",
    margin: "0 auto",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "18px",
    boxShadow:
      "0 8px 25px rgba(0,0,0,0.08)",
  },

  field: {
    marginBottom: "20px",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#333",
  },

  select: {
    width: "100%",
    padding: "14px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "#0f766e",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },

  info: {
    maxWidth: "1000px",
    margin: "50px auto 0",
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "25px",
  },

  infoCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow:
      "0 4px 15px rgba(0,0,0,0.06)",
  },

  infoIcon: {
    fontSize: "40px",
  },

};

export default IndiaHospitals;
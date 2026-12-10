
import axios from "axios";

// LIVE BACKEND URL
const API_URL = "https://medicar-ndqa.onrender.com";

// ==============================
// HOSPITALS
// ==============================

export const getHospitals = async () => {
  const response = await axios.get(`${API_URL}/hospitals`);
  return response.data;
};

// ==============================
// DOCTORS
// ==============================

export const getDoctors = async () => {
  const response = await axios.get(`${API_URL}/doctors`);
  return response.data;
};

// ==============================
// APPOINTMENTS
// ==============================

export const getAppointments = async () => {
  const response = await axios.get(`${API_URL}/appointments`);
  return response.data;
};

export const createAppointment = async (appointmentData) => {
  const response = await axios.post(
    `${API_URL}/appointments`,
    appointmentData
  );

  return response.data;
};

export const deleteAppointment = async (id) => {
  const response = await axios.delete(
    `${API_URL}/appointments/${id}`
  );

  return response.data;
};

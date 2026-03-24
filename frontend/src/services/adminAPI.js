import axios from "axios";

const API_URL = "http://localhost:5000/api/admin";

/* =====================
   LOGIN ADMIN
===================== */
export const loginAdmin = (email, password) => {
  return axios.post(`${API_URL}/login`, { email, password });
};

/* =====================
   GET DEMANDES
===================== */
export const getDemandes = (token) => {
  return axios.get(`${API_URL}/demandes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

/* =====================
   UPDATE STATUS
===================== */
export const updateDemandeStatus = (id, status, token) => {
  return axios.put(
    `${API_URL}/demandes/${id}`,
    { status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
};

import axios from "axios";

const API_BASE_URL = "http://localhost:4000"; // backend

export async function fetchSales(params) {
  const res = await axios.get(`${API_BASE_URL}/api/sales`, { params });
  return res.data;
}

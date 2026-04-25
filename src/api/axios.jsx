import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommercewebsite-two-pi.vercel.app/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;

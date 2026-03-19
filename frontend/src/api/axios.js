// api/axios.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5009/api",
});

API.interceptors.request.use((req) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
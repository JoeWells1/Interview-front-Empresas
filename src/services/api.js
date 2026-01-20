import axios from "axios";

const api = axios.create({
  baseURL: "https://www.back.quadra.ofsystem.com.pe/api",
  headers: {
    Accept: "application/json",
  }
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

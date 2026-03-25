// frontend/src/services/api.ts
import axios from "axios";

const API_URL = "http://127.0.0.1:8000"; // Ajusta si tu backend corre en otro puerto

// Crear instancia de Axios con configuración base
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para incluir token JWT automáticamente en cada petición
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // o sessionStorage si prefieres
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
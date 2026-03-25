// frontend/src/services/auth.ts
import api from "./api";

// Función de login
export async function login(email: string, password: string) {
  const response = await api.post("/user/login", { email, password });
  const token = response.data.acceso_token;

  // Guardar token en localStorage
  localStorage.setItem("token", token);

  return response.data;
}

// Función de logout
export function logout() {
  localStorage.removeItem("token");
}

// Obtener datos del usuario autenticado
export async function getUser() {
  const token = localStorage.getItem("token");
  
  if (!token) {
    throw new Error("No hay token disponible");
  }

  const response = await api.get("/user/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

// Verificar si hay token guardado
export function isAuthenticated(): boolean {
  return !!localStorage.getItem("token");
}
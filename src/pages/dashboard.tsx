import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import axios from "axios";

interface UserData {
  id: number;
  email: string;
  fullName: string;
  role: string;
  tel: string;
  verified: boolean;
  isActive: boolean;
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await api.get("/user/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(response.data);
      } catch (err) {
        if (axios.isAxiosError(err) && err.response) {
          setError(err.response.data?.detail || "Error al obtener datos del usuario");
        } else {
          setError("Error de conexión");
        }
        // Si falla, redirige al login
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-tr from-emerald-950 to-gray-900 text-white">
      <div className="bg-gray-800 rounded-xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-green-400 mb-6">Dashboard</h1>

        {error && (
          <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-2 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}

        {user ? (
          <div className="space-y-3">
            <p><strong>Nombre:</strong> {user.fullName}</p>
            <p><strong>Correo:</strong> {user.email}</p>
            <p><strong>Rol:</strong> {user.role}</p>
            <p><strong>Teléfono:</strong> {user.tel || "No registrado"}</p>
            <p><strong>Verificado:</strong> {user.verified ? "Sí" : "No"}</p>
            <p><strong>Activo:</strong> {user.isActive ? "Sí" : "No"}</p>
          </div>
        ) : (
          <p>Cargando datos del usuario...</p>
        )}

        <button
          onClick={handleLogout}
          className="mt-6 w-full rounded-lg bg-green-500 py-3 font-semibold text-white hover:bg-green-600 transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import axios from "axios";

const VerificationCode: React.FC = () => {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState(localStorage.getItem("email") || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!code.trim() || !email.trim()) {
      setError("Por favor ingresa el código y el correo");
      return;
    }

    setLoading(true);

    try {
      // 👇 Validar el código con el backend
      await api.post("/user/verify-code", {
        email,
        code,
      });

      // 👇 Guardar email y código para usarlos en NewPassword
      localStorage.setItem("email", email);
      localStorage.setItem("code", code);

      // Ir a la pantalla de nueva contraseña
      navigate("/new-password");
    } catch (err) {
      console.error("Error verificando código:", err);
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data?.detail || "Error al verificar el código");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Error al verificar el código");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full h-screen items-center justify-center bg-gradient-to-tr from-emerald-950 to-gray-900">
      <div className="w-full max-w-lg min-h-[400px] rounded-2xl bg-gray-800 p-12 shadow-2xl relative">
        <Link
          to="/"
          className="absolute top-2 left-4 text-gray-400 hover:text-green-400 text-sm"
        >
          ← Volver al inicio
        </Link>

        <h1 className="text-3xl font-bold text-green-400 mb-4">Lubix</h1>
        <h2 className="text-xl text-white mb-6">Verificación de Código</h2>
        <p className="text-gray-300 mb-8">
          Ingresa el código que recibiste en tu correo para continuar.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2">Correo *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full rounded-lg bg-gray-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Código *</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={loading}
              className="w-full rounded-lg bg-gray-700 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Código recibido"
              required
            />
          </div>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-2 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !code.trim() || !email.trim()}
            className="w-full rounded-lg bg-green-500 py-3 font-semibold text-white hover:bg-green-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Verificando..." : "Verificar código"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerificationCode;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import axios from "axios";

const Register: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validaciones
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setError("Por favor completa todos los campos");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Por favor ingresa un correo electrónico válido");
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (!acceptTerms) {
      setError("Debes aceptar los términos y condiciones");
      return;
    }

    setLoading(true);

    try {
      await api.post("/user/register", {
        fullName: name,
        email,
        tell: "",
        hashed_password: password,
        role: "user",
        isActive: true,
        verified: false,
      });

      localStorage.setItem("email", email);

      navigate("/verific-code");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        const detail = err.response.data?.detail;
        if (typeof detail === "string") {
          setError(detail);
        } else if (Array.isArray(detail)) {
          setError(detail.map((d: Record<string, unknown>) => d.msg).join(", "));
        } else {
          setError("Error en los datos enviados");
        }
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("No se pudo crear la cuenta");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full h-screen">
      {/* Mitad izquierda */}
      <div className="relative w-full flex items-center justify-center lg:w-1/2 bg-gradient-to-tr from-emerald-950 to-gray-900 overflow-y-auto">
        <a
          href="/"
          className="absolute top-4 left-4 text-gray-500 hover:text-green-400 text-xs px-2 py-1 rounded transition-colors duration-200"
        >
          ← Atrás
        </a>

        <div className="w-full max-w-sm rounded-2xl bg-gray-800 p-6 shadow-lg my-8">
          <h1 className="text-2xl font-bold text-green-400 mb-2">Lubix</h1>
          <h2 className="text-xl text-white mb-6">Crear Cuenta</h2>
          <p className="text-gray-300 mb-6">Únete a nuestra comunidad</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-300 mb-1">Nombre completo *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                className="w-full rounded bg-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Correo electrónico *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full rounded bg-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Contraseña *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full rounded bg-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••"
                required
              />
              <p className="text-xs text-gray-400 mt-1">Mínimo 8 caracteres</p>
            </div>

            <div>
              <label className="block text-gray-300 mb-1">Confirmar contraseña *</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                className="w-full rounded bg-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-400 px-4 py-2 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="flex items-center text-gray-300">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={() => setAcceptTerms(!acceptTerms)}
                disabled={loading}
                className="mr-2 disabled:opacity-50 disabled:cursor-not-allowed"
                required
              />
              <span>
                Acepto los{" "}
                <a href="#" className="text-green-400 hover:underline">
                  términos y condiciones
                </a>{" "}
                y la{" "}
                <a href="#" className="text-green-400 hover:underline">
                  política de privacidad
                </a>
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded bg-green-500 py-2 font-semibold text-white hover:bg-green-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creando cuenta..." : "Crear Cuenta"}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-400">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-green-400 hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>

      {/* Mitad derecha */}
      <div className="hidden relative lg:flex h-full w-1/2 items-center justify-center bg-gray-300">
        <div className="relative flex flex-col items-center">
          <h1
            className="hidden lg:block absolute -top-52 w-full text-center text-5xl font-extrabold bg-gradient-to-r from-emerald-600 via-green-900 to-gray-900 bg-clip-text text-transparent animate-fadeIn drop-shadow-lg"
          >
            Bienvenidos a Lubix
          </h1>

          <div className="relative mt-32 w-80 h-80 rounded-full bg-gradient-to-tr from-emerald-500 to-emerald-800 shadow-[0_0_60px_rgba(16,185,129,0.6)] animate-bounce"></div>
          <div className="w-40 h-16 bg-emerald-500/40 rounded-full blur-md animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Register;
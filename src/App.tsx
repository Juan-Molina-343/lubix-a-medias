
// frontend/src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/registrer";
import ResetPassword from "./pages/reset-password";
import VerificationCode from "./pages/verific-code"; // asegúrate que el archivo exista
import NewPassword from "./pages/new-password";
import Dashboard from "./pages/dashboard";
import PrivateRoute from "./components/PrivateRoute";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Página principal */}
        <Route path="/" element={<Home />} />

        {/* Rutas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/recover" element={<ResetPassword />} />
        <Route path="/verific-code" element={<VerificationCode />} /> {/* aquí corregido */}
        <Route path="/new-password" element={<NewPassword />} />

        {/* Ruta protegida */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Redirigir a Home por defecto */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
};

export default App;
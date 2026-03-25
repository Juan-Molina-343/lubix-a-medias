import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  children: JSX.Element;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  // Verificamos si existe token en localStorage
  const token = localStorage.getItem("token");

  if (!token) {
    // Si no hay token, redirigimos al login
    return <Navigate to="/login" replace />;
  }

  // Si hay token, renderizamos el componente protegido
  return children;
};

export default PrivateRoute;
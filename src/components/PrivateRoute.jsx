import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

/**
 * Componente de orden superior que protege rutas privadas.
 * Si no existe un token de autenticación, redirige a la página de login.
 */
export default function PrivateRoute({ children }) {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
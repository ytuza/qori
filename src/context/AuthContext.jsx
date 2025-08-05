import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService, register as registerService } from '../services/authService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user')) || null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  // Persistir cambios en localStorage
  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [token, user]);

  const login = async (credentials) => {
    try {
      const data = await loginService(credentials);
      setToken(data.token);
      setUser(data.user);
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.message || 'Error al iniciar sesión');
    }
  };

  const register = async (values) => {
    try {
      const data = await registerService(values);
      setToken(data.token);
      setUser(data.user);
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.message || 'Error al registrarse');
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
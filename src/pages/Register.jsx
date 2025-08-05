import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Register() {
  const { register } = useAuth();
  const [form, setForm] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    referralCode: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.email) errs.email = 'Email es requerido';
    if (!form.password) errs.password = 'Contraseña es requerida';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Las contraseñas no coinciden';
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      await register({ 
        email: form.email, 
        password: form.password,
        referralCode: form.referralCode 
      });
    }
  };

  return (
    <div className="min-h-screen bg-dots-pattern">
      {/* Header */}
      <header className="glass border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center pulse-glow">
                <span className="text-white font-bold text-sm">Q</span>
              </div>
              <span className="text-xl font-bold text-gradient">
                Qoriwin
              </span>
            </Link>
            <Link
              to="/"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors duration-300"
            >
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center min-h-screen px-4 relative z-10">
        <div className="w-full max-w-md">
          {/* Card principal */}
          <div className="glass rounded-3xl shadow-2xl p-8 card-enter">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 pulse-glow">
                <span className="text-white text-2xl">✨</span>
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
                Suscríbete a Qoriwin
              </h1>
              <p className="text-gray-600">
                Solo S/ 5 al mes y participa en todos los sorteos sin límites
              </p>
            </div>
            
            {/* Mensaje informativo para desarrollo */}
            <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl">
              <div className="flex items-center space-x-2">
                <span className="text-green-600 text-lg">💡</span>
                <div className="text-sm text-green-800">
                  <strong>Modo desarrollo:</strong> Puedes usar cualquier email y contraseña para suscribirte.
                </div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  placeholder="ejemplo@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠️</span>
                    {errors.email}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Contraseña</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  placeholder="Mínimo 6 caracteres"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠️</span>
                    {errors.password}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Confirmar contraseña</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  placeholder="Repite la contraseña"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-2 flex items-center">
                    <span className="mr-1">⚠️</span>
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Código de referido 
                  <span className="text-gray-500 font-normal text-sm">(opcional)</span>
                </label>
                <input
                  type="text"
                  name="referralCode"
                  value={form.referralCode}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  placeholder="Ingresa el código si tienes uno"
                />
                {form.referralCode && (
                  <p className="text-green-600 text-sm mt-2 flex items-center">
                    <span className="mr-1">🎁</span>
                    ¡Genial! Recibirás beneficios adicionales
                  </p>
                )}
              </div>
              
              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover"
              >
                Suscribirse por S/ 5/mes
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                ¿Ya tienes cuenta?{' '}
                <Link 
                  to="/login" 
                  className="text-green-600 hover:text-green-700 font-semibold transition-colors duration-300"
                >
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
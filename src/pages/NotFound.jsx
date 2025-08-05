import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-4">
      <h1 className="text-4xl font-bold mb-2">404</h1>
      <p className="text-lg mb-6">Página no encontrada</p>
      <Link to="/" className="text-blue-600 underline">Volver al inicio</Link>
    </div>
  );
}
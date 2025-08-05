import React from 'react';

/**
 * Loader sencillo utilizado como fallback durante la carga perezosa.
 */
export default function Loader() {
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <span className="text-gray-600">Cargando…</span>
    </div>
  );
}
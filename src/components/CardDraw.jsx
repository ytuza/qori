import React from 'react';
import useAuth from '../hooks/useAuth';

/**
 * Tarjeta reutilizable para mostrar información de un sorteo y un botón de participación.
 *
 * @param {Object} draw Datos del sorteo.
 * @param {Function} onParticipate Función a ejecutar cuando se hace clic en "Participar".
 */
export default function CardDraw({ draw, onParticipate }) {
  const { id, title, image, prize, drawDate } = draw;
  const { token } = useAuth();
  const formattedDate = drawDate ? new Date(drawDate).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }) : '';

  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 border border-white/20 flex flex-col min-h-[420px]">
      {/* Imagen con overlay */}
      <div className="relative overflow-hidden flex-shrink-0">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              // Fallback en caso de error de carga de imagen
              e.target.src = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop';
            }}
          />
        )}
        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Badge de fecha */}
        {formattedDate && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-lg">
            {formattedDate}
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        {/* Título con altura mínima fija */}
        <div className="min-h-[60px] flex items-start mb-4">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
            {title}
          </h3>
        </div>
        
        {/* Premio */}
        <div className="mb-6 flex-grow">
          <p className="text-sm text-gray-500 mb-1">Premio:</p>
          <p className="text-lg font-semibold text-gray-700 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {prize}
          </p>
        </div>
        
        {/* Botón de participación */}
        <div className="mt-auto">
          {token ? (
            <button
              onClick={() => onParticipate(id)}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group-hover:scale-105"
            >
              Participar
            </button>
          ) : (
            <button
              onClick={() => onParticipate(id)}
              className="w-full px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-xl cursor-not-allowed font-semibold shadow-lg opacity-75"
              disabled
            >
              Suscríbete para participar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
import React from 'react';

/**
 * Tarjeta reutilizable para mostrar información de un sorteo y un botón de participación.
 *
 * @param {Object} draw Datos del sorteo.
 * @param {Function} onParticipate Función a ejecutar cuando se hace clic en "Participar".
 */
export default function CardDraw({ draw, onParticipate }) {
  const { id, title, image, prize, drawDate } = draw;
  const formattedDate = drawDate ? new Date(drawDate).toLocaleDateString('es-PE') : '';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col justify-between">
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover"
          onError={(e) => {
            // Fallback en caso de error de carga de imagen
            e.target.src = 'https://via.placeholder.com/400x300?text=Sorteo';
          }}
        />
      )}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold mb-1 truncate">{title}</h3>
        <p className="text-sm text-gray-500 mb-1">{prize}</p>
        {formattedDate && (
          <p className="text-xs text-gray-400 mb-2">{formattedDate}</p>
        )}
        <div className="mt-auto">
          <button
            onClick={() => onParticipate(id)}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          >
            Participar
          </button>
        </div>
      </div>
    </div>
  );
}
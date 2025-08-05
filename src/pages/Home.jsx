import React from 'react';
import useDraws from '../hooks/useDraws';
import useAuth from '../hooks/useAuth';
import CardDraw from '../components/CardDraw';

export default function Home() {
  const { draws, loading, error } = useDraws();
  const { logout, user } = useAuth();

  const handleParticipate = (drawId) => {
    // Esta función puede llamar al backend para registrar la participación.
    alert(`Participaste en el sorteo ${drawId}! (Funcionalidad pendiente de implementar)`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-700">SorteosLatam</h1>
          <div className="flex items-center space-x-4">
            {user && <span className="text-sm text-gray-600">{user.email}</span>}
            <button
              onClick={logout}
              className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-4xl mx-auto p-4">
        <h2 className="text-2xl font-semibold mb-4">Próximos sorteos</h2>
        {loading && <p>Cargando sorteos…</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && draws.length === 0 && (
          <p>No hay sorteos disponibles en este momento. ¡Vuelve pronto!</p>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {draws.map((draw) => (
            <CardDraw key={draw.id} draw={draw} onParticipate={handleParticipate} />
          ))}
        </div>
      </main>
    </div>
  );
}
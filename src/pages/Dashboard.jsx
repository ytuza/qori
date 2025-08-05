import React from 'react';
import { Link } from 'react-router-dom';
import useDraws from '../hooks/useDraws';
import useAuth from '../hooks/useAuth';
import CardDraw from '../components/CardDraw';

export default function Dashboard() {
  const { draws, loading, error } = useDraws();
  const { logout, user } = useAuth();

  const handleParticipate = (drawId) => {
    // Esta función puede llamar al backend para registrar la participación.
    alert(`Participaste en el sorteo ${drawId}! (Funcionalidad pendiente de implementar)`);
  };

  return (
    <div className="min-h-screen bg-grid-pattern">
      {/* Header moderno */}
      <header className="glass border-b border-white/20 sticky top-0 z-50">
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
            
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors duration-300"
              >
                Ver todos los sorteos
              </Link>
              <Link
                to="/subscription"
                className="px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-full hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover"
              >
                Mi Suscripción
              </Link>
              <span className="text-sm text-gray-600 hidden sm:block">{user?.email}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero section del dashboard */}
        <div className="text-center mb-12">
          <div className="inline-block w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center mb-6 pulse-glow">
            <span className="text-white text-3xl">👋</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              ¡Bienvenido,
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {user?.name || user?.email}!
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tu dashboard personal donde puedes ver y participar en todos los sorteos disponibles
          </p>
        </div>

        {/* Estadísticas del usuario */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="glass rounded-2xl p-6 text-center card-enter">
            <div className="text-3xl font-bold text-blue-600 mb-2">{draws.length}</div>
            <div className="text-gray-600">Sorteos disponibles</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center card-enter" style={{animationDelay: '0.1s'}}>
            <div className="text-3xl font-bold text-green-600 mb-2">✓</div>
            <div className="text-gray-600">Suscripción activa</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center card-enter" style={{animationDelay: '0.2s'}}>
            <div className="text-3xl font-bold text-purple-600 mb-2">0</div>
            <div className="text-gray-600">Participaciones</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center card-enter" style={{animationDelay: '0.3s'}}>
            <div className="text-3xl font-bold text-pink-600 mb-2">∞</div>
            <div className="text-gray-600">Sin límites</div>
          </div>
        </div>

        {/* Sección de sorteos */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Próximos sorteos
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Como suscriptor, puedes participar en todos estos sorteos sin restricciones
            </p>
          </div>
          
          {loading && (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="text-gray-600 mt-4 text-lg">Cargando sorteos…</p>
            </div>
          )}
          
          {error && (
            <div className="text-center py-16">
              <div className="inline-block w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-red-600 text-2xl">⚠️</span>
              </div>
              <p className="text-red-500 text-lg">{error}</p>
            </div>
          )}
          
          {!loading && !error && draws.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-block w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-gray-600 text-2xl">🎯</span>
              </div>
              <p className="text-gray-600 text-lg">No hay sorteos disponibles en este momento. ¡Vuelve pronto!</p>
            </div>
          )}
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {draws.map((draw, index) => (
              <div key={draw.id} className="card-enter" style={{animationDelay: `${index * 0.1}s`}}>
                <CardDraw draw={draw} onParticipate={handleParticipate} />
              </div>
            ))}
          </div>
        </div>

        {/* Sección de participaciones */}
        <div className="glass rounded-3xl p-8 mb-8">
          <div className="text-center mb-8">
            <div className="inline-block w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-white text-2xl">📊</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Mis participaciones</h3>
            <p className="text-gray-600">
              Aquí verás todos los sorteos en los que has participado y su estado
            </p>
          </div>
          
          <div className="text-center py-12">
            <div className="inline-block w-24 h-24 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-6">
              <span className="text-gray-500 text-4xl">📈</span>
            </div>
            <h4 className="text-xl font-semibold text-gray-700 mb-2">Funcionalidad en desarrollo</h4>
            <p className="text-gray-500 max-w-md mx-auto">
              Próximamente podrás ver el historial completo de tus participaciones, 
              estadísticas detalladas y el estado de cada sorteo en el que participes.
            </p>
          </div>
        </div>

        {/* CTA para invitar amigos */}
        <div className="text-center py-12 glass rounded-3xl">
          <div className="inline-block w-16 h-16 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-white text-2xl">🎁</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            ¡Invita a tus amigos!
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Comparte Qoriwin con tus amigos y familiares. 
            ¡Mientras más suscriptores tengamos, más emocionantes serán los sorteos!
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover">
            Compartir Qoriwin
          </button>
        </div>
      </main>
    </div>
  );
} 
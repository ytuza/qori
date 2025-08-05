import React from 'react';
import { Link } from 'react-router-dom';
import useDraws from '../hooks/useDraws';
import useAuth from '../hooks/useAuth';
import CardDraw from '../components/CardDraw';

export default function Home() {
  const { draws, loading, error } = useDraws();
  const { logout, user, token } = useAuth();

  const handleParticipate = (drawId) => {
    if (!token) {
      alert('Debes suscribirte para participar en los sorteos');
      return;
    }
    // Esta función puede llamar al backend para registrar la participación.
    alert(`Participaste en el sorteo ${drawId}! (Funcionalidad pendiente de implementar)`);
  };

  return (
    <div className="min-h-screen bg-subtle-mesh">
      {/* Header moderno */}
      <header className="glass sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center pulse-glow shadow-lg">
                <span className="text-white font-bold text-lg">Q</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-800 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                Qoriwin
              </span>
            </Link>
            
            <div className="flex items-center space-x-4">
              {token ? (
                <>
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover"
                  >
                    Mi Dashboard
                  </Link>
                  <span className="text-sm text-gray-600 hidden sm:block">{user?.email}</span>
                  <button
                    onClick={logout}
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover"
                  >
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors duration-300"
                  >
                    Iniciar sesión
                  </Link>
                  <Link
                    to="/register"
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover"
                  >
                    Suscribirse
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero section mejorado */}
        <div className="text-center py-20 lg:py-32 relative">
          {/* Logo grande y minimalista */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center pulse-glow shadow-2xl">
                <span className="text-white font-bold text-4xl">Q</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
                Qoriwin
              </h1>
            </div>
          </div>
          
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
              ¡Participa en
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              increíbles sorteos!
            </span>
          </h2>
          
          <p className="text-xl lg:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Gana premios increíbles como iPhones, motos, laptops y viajes. 
            <span className="text-blue-600 font-semibold"> ¡Suscríbete por solo S/ 5 al mes!</span>
          </p>
          
          {!token && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 font-semibold text-lg btn-hover"
              >
                ¡Suscríbete ahora!
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full hover:border-gray-400 hover:text-gray-900 transition-all duration-300 font-semibold text-lg btn-hover"
              >
                Ya tengo cuenta
              </Link>
            </div>
          )}
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-6 glass rounded-2xl shadow-lg card-enter">
            <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
            <div className="text-gray-600">Sorteos activos</div>
          </div>
          <div className="text-center p-6 glass rounded-2xl shadow-lg card-enter" style={{animationDelay: '0.1s'}}>
            <div className="text-3xl font-bold text-purple-600 mb-2">S/ 5</div>
            <div className="text-gray-600">Por mes</div>
          </div>
          <div className="text-center p-6 glass rounded-2xl shadow-lg card-enter" style={{animationDelay: '0.2s'}}>
            <div className="text-3xl font-bold text-pink-600 mb-2">24/7</div>
            <div className="text-gray-600">Disponible</div>
          </div>
        </div>

        {/* Sorteos section */}
        <div className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                {token ? 'Próximos sorteos' : 'Sorteos disponibles'}
              </span>
            </h2>
            {!token && (
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Suscríbete por solo S/ 5 al mes y participa en todos los sorteos. ¡Sin límites, sin restricciones!
              </p>
            )}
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

        {/* CTA final */}
        {!token && (
          <div className="text-center py-20 glass rounded-3xl mb-20">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              ¿Listo para ganar?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Únete a miles de suscriptores que ya están participando en nuestros sorteos
            </p>
            <Link
              to="/register"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 font-semibold text-lg btn-hover"
            >
              ¡Suscríbete ahora!
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
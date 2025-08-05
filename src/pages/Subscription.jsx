import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Subscription() {
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  // Simulamos el estado de suscripción
  const subscriptionStatus = {
    isActive: true,
    plan: 'monthly',
    nextBilling: '2025-02-05',
    amount: 5
  };

  const plans = [
    {
      id: 'monthly',
      name: 'Mensual',
      price: 5,
      period: 'mes',
      description: 'Perfecto para probar el servicio',
      badge: null,
      features: [
        'Participación en todos los sorteos',
        'Sin límite de participaciones',
        'Notificaciones de nuevos sorteos',
        'Soporte por email'
      ]
    },
    {
      id: 'quarterly',
      name: 'Trimestral',
      price: 12,
      period: '3 meses',
      description: '20% de descuento - Más popular',
      badge: 'Más Popular',
      originalPrice: 15,
      features: [
        'Participación en todos los sorteos',
        'Sin límite de participaciones',
        'Notificaciones de nuevos sorteos',
        'Soporte prioritario',
        'Estadísticas detalladas'
      ]
    },
    {
      id: 'annual',
      name: 'Anual',
      price: 40,
      period: '12 meses',
      description: '33% de descuento - Mejor valor',
      badge: 'Mejor Valor',
      originalPrice: 60,
      features: [
        'Participación en todos los sorteos',
        'Sin límite de participaciones',
        'Notificaciones de nuevos sorteos',
        'Soporte VIP 24/7',
        'Estadísticas detalladas',
        'Acceso anticipado a sorteos especiales',
        'Participaciones extra en sorteos premium'
      ]
    }
  ];

  const handleSubscribe = (planId) => {
    // Aquí iría la lógica de suscripción
    alert(`Procesando suscripción al plan ${plans.find(p => p.id === planId)?.name}...`);
  };

  const handleCancelSubscription = () => {
    // Aquí iría la lógica de cancelación
    alert('Procesando cancelación de suscripción...');
  };

  return (
    <div className="min-h-screen bg-topography">
      {/* Header */}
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
            <Link
              to="/dashboard"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors duration-300"
            >
              ← Volver al Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero section */}
        <div className="text-center mb-12">
          <div className="inline-block w-20 h-20 bg-gradient-to-r from-green-600 to-blue-600 rounded-3xl flex items-center justify-center mb-6 pulse-glow">
            <span className="text-white text-3xl">💳</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Mi Suscripción
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Gestiona tu suscripción y elige el plan que mejor se adapte a tus necesidades
          </p>
        </div>

        {/* Estado actual de suscripción */}
        <div className="glass rounded-3xl p-8 mb-12 card-enter">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Estado Actual</h2>
            <p className="text-gray-600">Información de tu suscripción actual</p>
          </div>

          {subscriptionStatus.isActive ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">✓</span>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-green-800 mb-2">Suscripción Activa</h3>
                <p className="text-green-700 mb-4">
                  Plan {plans.find(p => p.id === subscriptionStatus.plan)?.name} - S/ {subscriptionStatus.amount}/{plans.find(p => p.id === subscriptionStatus.plan)?.period}
                </p>
                <p className="text-sm text-green-600 mb-4">
                  Próxima facturación: {new Date(subscriptionStatus.nextBilling).toLocaleDateString('es-PE')}
                </p>
                <button
                  onClick={handleCancelSubscription}
                  className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all duration-300 btn-hover"
                >
                  Cancelar Suscripción
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">⚠️</span>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-semibold text-red-800 mb-2">Sin Suscripción Activa</h3>
                <p className="text-red-700 mb-4">
                  Necesitas una suscripción activa para participar en los sorteos
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Planes de suscripción */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Elige tu Plan</h2>
            <p className="text-lg text-gray-600">
              Todos los planes incluyen acceso completo a todos los sorteos sin restricciones
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className={`glass rounded-3xl p-8 relative card-enter transform transition-all duration-300 hover:-translate-y-2 ${
                  plan.badge ? 'ring-2 ring-blue-500 ring-opacity-50' : ''
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-full">
                      {plan.badge}
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
                  <div className="mb-2">
                    {plan.originalPrice && (
                      <span className="text-lg text-gray-500 line-through mr-2">
                        S/ {plan.originalPrice}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-blue-600">S/ {plan.price}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">por {plan.period}</p>
                  <p className="text-gray-700">{plan.description}</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <span className="text-green-600 mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSubscribe(plan.id)}
                  className={`w-full px-6 py-3 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 btn-hover ${
                    subscriptionStatus.isActive && subscriptionStatus.plan === plan.id
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
                  }`}
                  disabled={subscriptionStatus.isActive && subscriptionStatus.plan === plan.id}
                >
                  {subscriptionStatus.isActive && subscriptionStatus.plan === plan.id
                    ? 'Plan Actual'
                    : subscriptionStatus.isActive
                    ? 'Cambiar a este Plan'
                    : 'Suscribirse'
                  }
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="glass rounded-3xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Preguntas Frecuentes</h2>
            <p className="text-gray-600">Todo lo que necesitas saber sobre tu suscripción</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="bg-white/50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-2">¿Puedo cancelar en cualquier momento?</h3>
              <p className="text-gray-600 text-sm">
                Sí, puedes cancelar tu suscripción en cualquier momento. Seguirás teniendo acceso hasta el final de tu período de facturación.
              </p>
            </div>

            <div className="bg-white/50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-2">¿Hay límite de participaciones?</h3>
              <p className="text-gray-600 text-sm">
                No, con cualquier plan puedes participar en todos los sorteos disponibles sin ningún límite.
              </p>
            </div>

            <div className="bg-white/50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-2">¿Puedo cambiar de plan?</h3>
              <p className="text-gray-600 text-sm">
                Sí, puedes cambiar tu plan en cualquier momento. Los cambios se aplicarán en tu próximo ciclo de facturación.
              </p>
            </div>

            <div className="bg-white/50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-2">¿Qué métodos de pago aceptan?</h3>
              <p className="text-gray-600 text-sm">
                Aceptamos tarjetas de crédito/débito, Yape, Plin y transferencias bancarias.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 
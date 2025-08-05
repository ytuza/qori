import { API_URL } from '../utils/config';

export async function login({ email, password }) {
  // Simulación de login exitoso para desarrollo
  // TODO: Reemplazar con llamada real al backend cuando esté disponible
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'fake-jwt-token-for-development',
        user: {
          id: 1,
          email: email,
          name: email.split('@')[0] // Usar la parte antes del @ como nombre
        }
      });
    }, 500); // Simular delay de red
  });
}

export async function register({ email, password }) {
  // Simulación de registro exitoso para desarrollo
  // TODO: Reemplazar con llamada real al backend cuando esté disponible
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'fake-jwt-token-for-development',
        user: {
          id: 1,
          email: email,
          name: email.split('@')[0] // Usar la parte antes del @ como nombre
        }
      });
    }, 500); // Simular delay de red
  });
}
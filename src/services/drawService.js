import { API_URL } from '../utils/config';

export async function getDraws() {
  const response = await fetch(`${API_URL}/api/draws/`);
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'No se pudieron obtener los sorteos');
  }
  return response.json();
}
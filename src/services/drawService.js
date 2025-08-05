import { API_URL } from '../utils/config';

export async function getDraws() {
  // Datos de ejemplo para desarrollo
  // TODO: Reemplazar con llamada real al backend cuando esté disponible
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "Sorteo de iPhone 15 Pro",
          image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
          prize: "iPhone 15 Pro 256GB",
          drawDate: "2025-08-31T18:00:00Z"
        },
        {
          id: 2,
          title: "Moto deportiva Honda CBR",
          image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
          prize: "Honda CBR 600RR",
          drawDate: "2025-09-15T18:00:00Z"
        },
        {
          id: 3,
          title: "Laptop Gaming ASUS ROG",
          image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop",
          prize: "ASUS ROG Strix G15",
          drawDate: "2025-09-30T18:00:00Z"
        },
        {
          id: 4,
          title: "Viaje a Cancún",
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
          prize: "Paquete turístico 7 días",
          drawDate: "2025-10-15T18:00:00Z"
        }
      ]);
    }, 800); // Simular delay de red
  });
}
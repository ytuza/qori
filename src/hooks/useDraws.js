import { useEffect, useState } from 'react';
import { getDraws } from '../services/drawService';

export default function useDraws() {
  const [draws, setDraws] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getDraws();
        setDraws(data);
      } catch (err) {
        setError(err.message || 'Error al obtener sorteos');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return { draws, loading, error };
}
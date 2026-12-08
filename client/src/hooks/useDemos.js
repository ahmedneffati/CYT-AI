import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import fallback from '../lib/demosFallback.js';

// Charge les démos depuis l'API ; si l'API est arrêtée, utilise la copie locale.
export function useDemos() {
  const [demos, setDemos] = useState(fallback);
  const [source, setSource] = useState('local');
  useEffect(() => {
    let alive = true;
    api('/demos')
      .then((d) => {
        if (alive && Array.isArray(d) && d.length) {
          setDemos(d);
          setSource('api');
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return { demos, source };
}

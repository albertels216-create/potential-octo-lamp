
import { useState, useCallback } from 'react';

export default function useWatchlist() {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = useCallback((movie) => {
    setWatchlist(prev => prev.some(m => m.id === movie.id) ? prev : [...prev, movie]);
  }, []);

  const removeFromWatchlist = useCallback((movieId) => {
    setWatchlist(prev => prev.filter(m => m.id !== movieId));
  }, []);

  return { watchlist, addToWatchlist, removeFromWatchlist };
}


import React, { useMemo, useState } from 'react';
import movieList from './data/movieList';
import FiltersBar from './components/FiltersBar';
import CustomSelect from './components/CustomSelect';
import MoviesTable from './components/MoviesTable';
import WatchlistTable from './components/WatchlistTable';
import useWatchlist from './state/useWatchlist';

export default function App() {
  const [filterText, setFilterText] = useState('');
  const [sortKey, setSortKey] = useState('rating'); // 'rating' | 'rank' | 'releaseYear'
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  const filtered = useMemo(() => {
    const t = filterText.trim().toLowerCase();
    return movieList.filter(m => {
      const matchesTitle = m.title.toLowerCase().includes(t);
      const matchesDuration = String(m.duration).includes(t);
      return t === '' || matchesTitle || matchesDuration;
    });
  }, [filterText]);

  const movies = useMemo(() => {
    const list = [...filtered];
    list.sort((a, b) => {
      if (sortKey === 'rating' || sortKey === 'rank' || sortKey === 'releaseYear') {
        return (b[sortKey] ?? 0) - (a[sortKey] ?? 0);
      }
      return 0;
    });
    return list;
  }, [filtered, sortKey]);

  return (
    <div className="page">
      {!import.meta.env.VITE_MDL_API_KEY && (
        <div style={{background: "#3b82f6", padding: 8, borderRadius: 6, marginBottom: 12}}>
          API key missing. Create <code>.env.local</code> with VITE_MDL_API_KEY.
        </div>
      )}
      <h1>Movies</h1>
      <div className="controls-row">
        <FiltersBar value={filterText} onChange={setFilterText} />
        <CustomSelect
          id="sort-by"
          label="Sort by"
          value={sortKey}
          onChange={setSortKey}
          options={[
            { value: 'rating', label: 'Rating' },
            { value: 'rank', label: 'Rank' },
            { value: 'releaseYear', label: 'Release Year' },
          ]}
        />
      </div>

      <MoviesTable
        movies={movies}
        watchlist={watchlist}
        onAdd={addToWatchlist}
        onRemove={removeFromWatchlist}
      />

      <h2>Watchlist</h2>
      <WatchlistTable
        movies={watchlist}
        onRemove={removeFromWatchlist}
      />
    </div>
  );
}

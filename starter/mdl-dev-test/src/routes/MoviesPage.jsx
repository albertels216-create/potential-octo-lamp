import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getMovies } from "../lib/api";
import MoviesTable from "../components/MoviesTable";
import WatchlistTable from "../components/WatchlistTable";
import useWatchlist from "../state/useWatchlist";
import CustomSelect from "../components/CustomSelect";
import { useState } from "react";

export default function MoviesPage() {
  const { data, isLoading, isError } = useQuery({ queryKey: ["movies"], queryFn: getMovies });
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  const [sortBy, setSortBy] = useState('rank');

  if (isLoading) return <div style={{padding:20}}>Loading…</div>;
  if (isError) return <div style={{padding:20}}>Failed to load movies.</div>;

  const movies = Array.isArray(data) ? data : [];

  return (
    <>
      <div className="page wrap">
        <header className="app-header">
        <div className="brand">
          <img src="/logo.png" alt="matchdaylive logo" className="brand-logo" />
          <div className="brand-name" aria-hidden>
            <span className="brand-part brand-part--dark">matchday</span>
            <span className="brand-part brand-part--light">live</span>
          </div>
        </div>
        <div className="header-title">MOVIES</div>
        <div className="controls controls-row">
          <input type="search" placeholder="Search…" aria-label="Search movies" />
          <div className="sort-control">
            <label htmlFor="sort-select">Sort by</label>
            <CustomSelect
              id="sort-select"
              value={sortBy}
              onChange={(v) => setSortBy(v)}
              options={[
                { value: 'rank', label: 'Rank' },
                { value: 'rating', label: 'Rating' },
                { value: 'releaseYear', label: 'Year' },
              ]}
            />
          </div>
        </div>
        </header>
        <div>
          <MoviesTable
            movies={movies}
            watchlist={watchlist}
            onAdd={addToWatchlist}
            onRemove={removeFromWatchlist}
          />
        </div>
        <aside>
          <div className="side-card">
            <h3>Watchlist</h3>
            {(!watchlist || watchlist.length === 0) ? (
              <div className="side-empty">No items in watchlist</div>
            ) : (
              <WatchlistTable movies={watchlist} onRemove={removeFromWatchlist} />
            )}
          </div>
        </aside>
      </div>
    </>
  );
}

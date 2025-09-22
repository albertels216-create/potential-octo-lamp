import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getMovies } from "../lib/api";
import MoviesTable from "../components/MoviesTable";
import WatchlistTable from "../components/WatchlistTable";
import useWatchlist from "../state/useWatchlist";

export default function MoviesPage() {
  const { data, isLoading, isError } = useQuery({ queryKey: ["movies"], queryFn: getMovies });
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  if (isLoading) return <div style={{padding:20}}>Loading…</div>;
  if (isError) return <div style={{padding:20}}>Failed to load movies.</div>;

  const movies = Array.isArray(data) ? data : [];

  return (
    <>
      <header className="app-header">
        <div className="brand">
          <div className="brand-badge" />
          <b>matchdaylive</b>
        </div>
        <div className="header-title">MOVIES</div>
        <div className="controls">
          <input type="search" placeholder="Search…" aria-label="Search movies" />
          <select defaultValue="rank" aria-label="Sort by">
            <option value="rank">Rank</option>
            <option value="rating">Rating</option>
            <option value="releaseYear">Year</option>
          </select>
        </div>
      </header>
      <div className="page wrap">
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

import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

// Fallback poster resolver (keep it here for now)
function getPosterUrl(m = {}) {
  return (
    m.thumbnailUrl ??
    m.thumbnailURL ??
    m.posterUrl ??
    m.posterURL ??
    m.Poster ??
    m.imageUrl ??
    m.image ??
    m.img ??
    ""
  );
}

export default function MoviesTable({ movies, watchlist = [], onAdd, onRemove }) {
  const isInWatchlist = (id) => watchlist?.some?.(w => w.id === id);

  return (
    <div className="movies-list">
      <div className="card-list">
      {movies.map((m) => {
        const poster = getPosterUrl(m);
        const inWL = isInWatchlist(m.id);
        return (
          <div className="movie-card" key={m.id}>
            <img
              className="poster"
              src={poster || "https://via.placeholder.com/48x72?text=No+Image"}
              alt={m.title}
              width={48}
              height={72}
              onError={(e)=>{ e.currentTarget.src="https://via.placeholder.com/48x72?text=No+Image"; }}
            />

            <div className="card-main">
              <div className="card-title">{m.title}</div>
              <div className="card-meta">
                <span>{m.releaseYear}</span>
                <span>•</span>
                <span>{formatMinutes(m.duration)}</span>
              </div>
              <div className="stars" aria-label={`Rating ${m.rating} of 5`}>
                {Array.from({ length: 5 }, (_, i) => {
                  const filled = i < Number(m.rating || 0);
                  return (
                    <button
                      key={i}
                      aria-checked={filled ? "true" : "false"}
                      title={`${i + 1}`}
                      // wire onChange here later if you want inline editing in Exercise 2/3
                      onClick={(e)=>e.preventDefault()}
                    >
                      {filled ? "★" : "☆"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="card-actions">
              <Link to={`/movie/${m.id}`} className="icon-btn info" title="Info" aria-label={`Info about ${m.title}`}>
                i
              </Link>
              {!inWL ? (
                <button 
                  className="icon-btn watch" 
                  onClick={() => onAdd?.(m)} 
                  title="Add to watchlist" 
                  aria-label="Add to watchlist"
                >
                  +
                </button>
              ) : (
                <button 
                  className="icon-btn watch" 
                  onClick={() => onRemove?.(m.id)} 
                  title="Remove from watchlist" 
                  aria-label="Remove from watchlist"
                >
                  -
                </button>
              )}
            </div>
          </div>
        );
      })}

      {(!movies || movies.length === 0) && (
        <div className="movie-card" style={{justifyContent:"center", color:"#6b7280"}}>
          No movies found.
        </div>
      )}
      </div>
    </div>
  );
}

function formatMinutes(min = 0){
  const h = Math.floor(min/60), m = min%60;
  return `${h}h ${m}m`;
}

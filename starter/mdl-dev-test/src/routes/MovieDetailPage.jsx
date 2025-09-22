import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMovies, putRating, postReview } from "../lib/api";
import RatingStars from "../components/RatingStars";
import ReviewModal from "../components/ReviewModal";
import { useState } from "react";
import useWatchlist from "../state/useWatchlist";

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ["movies"], queryFn: getMovies });
  const [open, setOpen] = useState(false);
  const { watchlist, addToWatchlist } = useWatchlist();

  if (isLoading) return <div className="page">Loading…</div>;
  if (isError) return <div className="page">Failed to load movie.</div>;

  const movie = (data || []).find(m => m.id === id);
  if (!movie) return <div className="page">Not found</div>;

  const ratingMutation = useMutation({
    mutationFn: (r) => putRating(id, r),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["movies"] }),
  });

  const reviewMutation = useMutation({
    mutationFn: (payload) => postReview(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["movies"] }),
  });

  return (
    <div className="detail-wrap">
      <div className="detail-card">
        <img 
          src={movie.thumbnailUrl} 
          alt={movie.title} 
          className="detail-poster"
        />
        <h1 className="detail-title">{movie.title}</h1>
        <p className="detail-desc">{movie.description}</p>
        <div className="detail-year">{movie.year}</div>
        
        <div className="detail-stars">
          <RatingStars value={movie.rating} onChange={(r) => ratingMutation.mutate(r)} />
          {ratingMutation.isPending && <span>Saving…</span>}
        </div>

        <button 
          className="detail-primary"
          onClick={() => {
            addToWatchlist(movie);
            navigate("/movies");
          }}
        >
          + Add to watchlist
        </button>

        <div className="reviews-box">
          <div className="reviews-row">
            <div className="reviews-label">Reviews:</div>
            <button className="reviews-action" onClick={() => setOpen(true)}>
              ADD REVIEW
            </button>
          </div>
          {Array.isArray(movie.reviews) && movie.reviews.length ? (
            movie.reviews.map((rv, i) => (
              <div key={i}>
                <strong>{rv.name}</strong>
                <p>{rv.review}</p>
              </div>
            ))
          ) : (
            <div className="reviews-empty">No reviews found.</div>
          )}
        </div>

        <Link to="/movies" className="detail-back">← Go back</Link>

        {open && (
          <ReviewModal
            onClose={() => setOpen(false)}
            onSubmit={(form) => reviewMutation.mutate(form, { onSuccess: () => setOpen(false) })}
          />
        )}
      </div>
    </div>
  );
}

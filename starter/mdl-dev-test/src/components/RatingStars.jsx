import { useState } from "react";

export default function RatingStars({ value = 0, onChange }) {
  const rating = Number(value) || 0;

  return (
    <span className="stars">
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < rating;
        return (
          <button
            key={i}
            aria-checked={filled ? "true" : "false"}
            onClick={() => onChange?.(i + 1)}
            title={`${i + 1}`}
            // Style is handled by .stars in CSS for yellow and spacing
          >
            {filled ? "★" : "☆"}
          </button>
        );
      })}
    </span>
  );
}


const BASE = "https://6m2pz3cx95.execute-api.eu-west-2.amazonaws.com";
const API_KEY = import.meta.env.VITE_MDL_API_KEY;

// Diagnostics for missing key or accidental empty key
if (!API_KEY) {
  // eslint-disable-next-line no-console
  console.warn("Missing VITE_MDL_API_KEY — create .env.local and restart dev server.");
} else {
  // eslint-disable-next-line no-console
  console.log("API key present (len):", String(API_KEY).length);
}

const headers = {
  "x-api-key": API_KEY,
  "Content-Type": "application/json",
};

export async function getMovies() {
  const url = `${BASE}/movies`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText} :: ${text}`);
  }
  return res.json(); // Expecting an array
}

export async function putRating(movieId, rating) {
  const url = `${BASE}/movie/${movieId}/rating?rating=${rating}`;
  const res = await fetch(url, { method: "PUT", headers });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to update rating: ${res.status} ${res.statusText} :: ${text}`);
  }
  return res.json();
}

export async function postReview(movieId, { name, review }) {
  const url = `${BASE}/movie/${movieId}/review`;
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify({ name, review }) });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to add review: ${res.status} ${res.statusText} :: ${text}`);
  }
  return res.json();
}


// Client uses the server-side proxy at /api/proxy to keep secrets off the client.
const PROXY_PATH = '/api/proxy';

export async function getMovies() {
  const url = `${PROXY_PATH}?path=/movies`;
  const res = await fetch(url, { method: 'GET' });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText} :: ${text}`);
  }
  return res.json(); // Expecting an array
}

export async function putRating(movieId, rating) {
  const url = `${PROXY_PATH}?path=/movie/${movieId}/rating&rating=${rating}`;
  const res = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to update rating: ${res.status} ${res.statusText} :: ${text}`);
  }
  return res.json();
}

export async function postReview(movieId, { name, review }) {
  const url = `${PROXY_PATH}?path=/movie/${movieId}/review`;
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, review }) });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to add review: ${res.status} ${res.statusText} :: ${text}`);
  }
  return res.json();
}

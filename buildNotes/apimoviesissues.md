# Deep Analysis: API Movies Rendering Issues

## 1. Data Fetching & API Integration
- **API Key:** Must be present in `.env.local` as `VITE_MDL_API_KEY`. If missing, API calls will fail.
- **API Endpoint:** Should use `https://6m2pz3cx95.execute-api.eu-west-2.amazonaws.com/movies` with correct headers.
- **React Query:** Ensure `useQuery` is used in `MoviesPage` to fetch movies and data is passed to `MoviesTable`.
- **Network Issues:** Check browser console/network tab for failed requests or CORS errors.

## 2. Data Shape & Mapping
- **Movie Object Keys:** Each movie should have: `id`, `title`, `duration`, `releaseYear`, `rank`, `rating`, `thumbnailUrl` (or similar).
- **Key Mismatch:** If API returns different keys (e.g., `thumbnailURL`, `posterUrl`), update `getPosterUrl` helper to include all possible keys.
- **Console Logging:** Use `console.log('first movie keys:', Object.keys(movies[0]))` to verify actual keys from API.

## 3. Image Rendering Issues
- **Missing Images:** If `getPosterUrl` returns empty, check the actual key name in API data and update the helper.
- **Fallback:** Use a placeholder image if the poster URL is missing or fails to load.
- **CSS:** Ensure `img { max-width: 100%; height: auto; }` is present in global styles to prevent collapsed images.

## 4. Table Rendering Issues
- **Empty Table:** If no movies render, check:
  - API call success (status 200)
  - Data is an array and not empty
  - MoviesTable receives correct `movies` prop
- **Debugging:** Log `movies.length` and keys to verify data is passed and mapped correctly.

## 5. Watchlist & State
- **Watchlist Logic:** Ensure `onAdd` and `onRemove` handlers are implemented and update state.
- **App-wide State:** For advanced exercises, use context or state management to share watchlist and movie data.

## 6. Component Integration
- **MoviesTable:** Should receive `movies` array and render rows using correct keys and poster URLs.
- **Filters & Sorting:** Confirm filter and sort logic works with API data shape.

## 7. API Error Handling
- **Missing Key:** Show a banner if API key is missing.
- **Failed Fetch:** Display error message if API call fails.
- **Reset Data:** Use POST `/movies/reset` with API key to restore default data for testing.

## 8. General Debugging Steps
- Check `.env.local` for correct API key
- Restart the dev server after changing env vars
- Use browser console logs to inspect data and errors
- Update `getPosterUrl` helper as needed
- Confirm all required keys are present in movie objects
- Test with both local and API data

---

_Use this checklist to systematically debug and resolve issues with movie and image rendering in your MDL coding test project._

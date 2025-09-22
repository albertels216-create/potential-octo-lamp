# MoviesPage Deep Dive & Styling Analysis

## 1. Overview
The `MoviesPage` is the main UI for browsing, searching, sorting, and managing movies and the user's watchlist. It is the centerpiece of the app's user experience and leverages global styles, card layouts, header, controls, and a responsive grid. This analysis covers:
- Page structure and layout
- Component composition
- Styling (global, local, and component-specific)
- Interactions and accessibility
- Integration with other files

---

## 2. Page Structure & Layout

### a. Header
- **Class:** `.app-header`
- **Features:**
  - Brand badge and name (`.brand`, `.brand-badge`)
  - Page title (`.header-title`)
  - Controls row: search input and sort select (`.controls`)
- **Styling:**
  - White background, subtle border, flex layout, spacing, and branding colors.

### b. Main Content Grid
- **Class:** `.page.wrap`
- **Features:**
  - CSS grid: left column for movie cards, right column for watchlist panel.
  - Responsive max-width, padding, and gap.
- **Styling:**
  - Light background, grid layout, spacing for modern look.

### c. Card List (Movies)
- **Class:** `.card-list`, `.movie-card`, `.poster`, `.card-main`, `.card-title`, `.card-meta`, `.card-actions`, `.icon-btn`, `.stars`
- **Features:**
  - Each movie is a card with poster, title, meta info, rating stars, info button, and watchlist controls.
  - Fallback poster logic for missing images.
  - Tightly spaced, visually distinct cards.
- **Styling:**
  - White card background, border, box-shadow, rounded corners.
  - Poster: fixed size, object-fit, border.
  - Title: bold, spacing.
  - Meta: muted color, badges, flex layout.
  - Actions: icon buttons for info and watchlist, color-coded.
  - Stars: yellow (`var(--star)`), tight spacing, accessible.

### d. Watchlist Panel
- **Class:** `.side-card`, `.side-empty`
- **Features:**
  - Displays user's watchlist in a styled card.
  - Shows empty state if no items.
- **Styling:**
  - White background, border, shadow, rounded corners, muted empty text.

---

## 3. Global Styling (src/index.css)

### a. Theme Variables
- **Light theme:**
  - `--bg`, `--card`, `--text`, `--muted`, `--border`, `--shadow`, `--brand`, `--accent`, `--star`
- **Usage:**
  - Backgrounds, text, borders, shadows, accent colors, star color for ratings.

### b. Layout & Typography
- **Box-sizing:** universal
- **Font:** Inter, system-ui, Segoe UI, Roboto, Arial
- **Body:** margin 0, background, color, font size/line height
- **Grid:** `.page.wrap` for main layout

### c. Header & Controls
- **Header:** flex, gap, branding, border, background
- **Controls:** flex, gap, search input, select, box-shadow, border-radius

### d. Card List & Movie Cards
- **Card list:** flex column, gap
- **Movie card:** flex, gap, shadow, border, rounded, padding
- **Poster:** fixed size, border-radius, object-fit
- **Meta:** flex, muted color, badges
- **Actions:** icon buttons, color-coded, hover/active states
- **Stars:** yellow, tight spacing, accessible

### e. Watchlist Panel
- **Side card:** white, border, shadow, rounded, padding
- **Empty state:** muted color, font size

---

## 4. Component Analysis

### a. MoviesPage (src/routes/MoviesPage.jsx)
- **Imports:**
  - `MoviesTable`, `WatchlistTable`, `useWatchlist`
- **Header:** branding, title, controls
- **Grid:** movies list and watchlist panel
- **Props:** passes movies and watchlist state to children

### b. MoviesTable (src/components/MoviesTable.jsx)
- **Card list:** renders each movie as a card
- **Poster:** uses `getPosterUrl` for fallback
- **Meta:** year, duration (formatted)
- **Stars:** inline, yellow, tight spacing
- **Actions:** info button (links to detail), add/remove watchlist
- **Accessibility:** aria-labels, button roles

### c. WatchlistTable (src/components/WatchlistTable.jsx)
- **Displays:** movies in watchlist, remove button
- **Styling:** inherits `.side-card` styles

### d. RatingStars (src/components/RatingStars.jsx)
- **Stars:** yellow, tight spacing, accessible, interactive (future)
- **Styling:** `.stars` class, uses `var(--star)`

---

## 5. Interactions & Accessibility
- **Search:** input for filtering (future logic)
- **Sort:** select for sorting (future logic)
- **Watchlist:** add/remove with accessible buttons
- **Info:** links to detail page, aria-labels for screen readers
- **Stars:** aria-checked, button roles

---

## 6. Integration & Extensibility
- **Global styles:** ensure visual consistency across all pages/components
- **Component props:** allow for future extension (filter, sort, inline rating)
- **Responsive design:** grid and flex layouts adapt to screen size
- **Fallbacks:** posters, empty states, error boundaries

---

## 7. Recommendations
- **Keep global theme variables for easy theming
- **Use CSS classes for all layout and visual elements
- **Ensure all interactive elements have aria-labels
- **Maintain separation of layout (grid, flex) and content (cards, panels)
- **Future:** add filter/sort logic, inline rating, responsive tweaks

---

## 8. Summary
The MoviesPage and its related components are styled for a modern, accessible, and visually appealing experience. The use of global theme variables, grid/card layouts, and accessible controls ensures a robust foundation for further development and polish.

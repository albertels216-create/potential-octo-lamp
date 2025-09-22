# Header Block Analysis

## Structure Overview

The header section consists of two main components:
1. App title/heading ("Movies")
2. Controls row (search filter and sort selector)

## Components

### 1. FiltersBar Component
```jsx
<FiltersBar value={filterText} onChange={setFilterText} />
```
- Simple input component for filtering movies
- Controlled component with value and onChange props
- Placeholder text: "Filter by title or duration…"

### 2. SortSelect Component
```jsx
<SortSelect value={sortKey} onChange={setSortKey} />
```
- Wrapped in a `sort-control` div
- Contains "Sort by" label and select dropdown
- Options: Rating, Rank, Release Year
- Default value: "rating"

## CSS Analysis

### Root Variables (Relevant to Header)
```css
:root {
  --text: #111827;     /* Main text color */
  --muted: #6b7280;    /* Used for sort label */
  --border: #e5e7eb;   /* Border color for inputs */
  --bg: #f7f8fb;       /* Page background */
}
```

### Layout Styles

#### Controls Row Container
```css
.controls-row {
  display: flex;
  gap: 10px;
  margin-left: auto;
  align-items: center;
}
```
- Uses flexbox for horizontal layout
- 10px gap between elements
- `margin-left: auto` pushes controls to the right
- Vertically centered alignment

#### Sort Control Wrapper
```css
.sort-control {
  display: flex;
  align-items: center;
  gap: 8px;
}
```
- Flexbox layout for label and select
- 8px gap between label and select
- Vertically centered alignment

### Form Elements

#### Shared Input/Select Styles
```css
.controls-row input[type="search"], .controls-row select {
  background: #fff;
  color: var(--text);
  border: 1px solid var(--border);
  padding: 8px 12px;
  border-radius: 8px;
  outline: none;
  font-size: 14px;
}
```

#### Search Input Specific
```css
.controls-row input[type="search"] {
  background-image: url("data:image/svg+xml,...");  /* Search icon SVG */
  background-position: 12px center;
  background-repeat: no-repeat;
  background-size: 16px;
  padding-left: 28px;
}
```
- Custom search icon via SVG background
- Left padding to accommodate icon
- Icon positioned 12px from left

#### Select Dropdown Specific
```css
.controls-row select {
  padding-right: 12px;
  cursor: pointer;
  min-width: 80px;
  appearance: none;
  -webkit-appearance: none;
  background-image: none;
}
```
- Removes default arrow indicator
- Minimum width ensures readability
- Pointer cursor for better UX

### Typography

#### Sort Label
```css
.sort-control label {
  color: var(--muted);
  font-size: 14px;
  white-space: nowrap;
}
```
- Muted gray color
- Matches input text size
- Prevents unwanted wrapping

### Interactive States

#### Focus States
```css
.controls-row input:focus, .controls-row select:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}
```
- Accent color border
- Subtle focus ring via box-shadow
- Applied to both input and select

### Placeholder Text
```css
.controls-row input::placeholder {
  color: var(--muted);
}
```
- Uses muted color for placeholder text

## Component Relationships

1. **State Management**
   - Filter text and sort key managed in App.jsx
   - Changes propagate down through props
   - State updates trigger filtering and sorting logic

2. **Layout Flow**
   - Controls row uses auto margins for positioning
   - Flexbox gaps maintain consistent spacing
   - Vertical alignment ensures clean presentation

## Visual Hierarchy

1. Search input takes primary focus (wider)
2. Sort control is secondary but clearly associated
3. Consistent padding and border radius across elements
4. Subtle borders and shadows for depth
5. Clear visual separation between controls

## Accessibility Considerations

1. Proper semantic HTML (label with select)
2. Focus states clearly visible
3. Adequate color contrast
4. Cursor feedback for interactive elements
5. Readable font sizes (14px minimum)

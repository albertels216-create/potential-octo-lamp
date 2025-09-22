
export default function SortSelect({ value, onChange }) {
  return (
    <div className="sort-control">
      <label>Sort by</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="rating">Rating</option>
        <option value="rank">Rank</option>
        <option value="releaseYear">Release Year</option>
      </select>
    </div>
  );
}

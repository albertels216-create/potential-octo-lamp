
export default function FiltersBar({ value, onChange }) {
  return (
    <input
      placeholder="Filter by title or duration…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

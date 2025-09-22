
export default function WatchlistTable({ movies, onRemove }) {
  if (!movies.length) return <p>No items in watchlist.</p>;

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Poster</th><th>Title</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        {movies.map(m => (
          <tr key={m.id}>
            <td><img src={m.thumbnailUrl} alt={m.title} width="40" /></td>
            <td>{m.title}</td>
            <td><button onClick={() => onRemove(m.id)}>Remove</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

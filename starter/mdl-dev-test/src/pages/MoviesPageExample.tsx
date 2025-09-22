import { useEffect, useState } from 'react';
import { apiGet } from '@/lib/api';

type Item = { id: number | string; title?: string; name?: string };
type ApiResponse = { results?: Item[]; products?: Item[] } | any;

export default function MoviesPageExample(): JSX.Element {
  const [items, setItems] = useState<Item[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    apiGet('/movie/now_playing', { language: 'en-US', page: 1 })
      .then((data: ApiResponse) => setItems(Array.isArray(data?.results) ? data.results : data?.products || []))
      .catch((e: unknown) => setErr(String(e)));
  }, []);

  if (err) return <div>Error: {err}</div>;
  if (!items) return <div>Loading…</div>;
  return (
    <ul>
      {items.map((m: Item) => <li key={String(m.id)}>{m.title || m.name}</li>)}
    </ul>
  );
}

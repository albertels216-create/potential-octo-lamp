export default function getPosterUrl(m = {}) {
  return (
    m.thumbnailUrl ??
    m.thumbnailURL ??
    m.posterUrl ??
    m.posterURL ??
    m.Poster ??        // common external API field
    m.imageUrl ??
    m.image ??
    m.img ??
    ""
  );
}

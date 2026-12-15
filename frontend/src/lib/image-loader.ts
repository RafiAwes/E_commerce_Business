/** Asks Unsplash's image server for the exact width needed, in a modern format. */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  return `${src}&auto=format&q=${quality ?? 72}&w=${width}`;
}

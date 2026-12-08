/** A leaning band of scrolling text. The second copy is decorative, so the text is read once. */
export default function Ticker({ items }: { items: string[] }) {
  const run = (hidden: boolean) => (
    <span className="ticker-run" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="inline-flex items-center">
          {t}
          <span aria-hidden="true" className="inline-block w-3 h-3 bg-accent-ink mx-6" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="ticker">
      <div className="ticker-track stamp text-lg md:text-xl">
        {run(false)}
        {run(true)}
        {run(true)}
      </div>
    </div>
  );
}

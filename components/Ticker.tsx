interface TickerItem {
  text: string;
  /** Show this item only in one persona (an easter egg). */
  only?: string;
}

/** A band of scrolling text. The extra copies are decorative, so the text is read once. */
export default function Ticker({ items }: { items: TickerItem[] }) {
  const run = (hidden: boolean) => (
    <span className="ticker-run" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t.text} className={`items-center ${t.only ? `only-${t.only} only-flex` : "inline-flex"}`} aria-hidden={t.only ? true : undefined}>
          {t.text}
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

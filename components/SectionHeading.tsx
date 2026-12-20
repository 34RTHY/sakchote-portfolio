/** A numbered section heading: a vermilion number tag beside a leaning title slab. */
export default function SectionHeading({ n, children, id }: { n: number; children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="sheet-h2">
      <span className="n num">{n}</span>
      <span className="t cond text-[clamp(1.2rem,5.6vw,1.875rem)] md:text-5xl">{children}</span>
    </h2>
  );
}

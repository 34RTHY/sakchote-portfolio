/** A numbered datasheet section heading: number and title on one heavy rule. */
export default function SectionHeading({ n, children, id }: { n: number; children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="sheet-h2">
      <span className="n cond text-4xl md:text-5xl num">{n}</span>
      <span className="cond text-4xl md:text-5xl">{children}</span>
    </h2>
  );
}

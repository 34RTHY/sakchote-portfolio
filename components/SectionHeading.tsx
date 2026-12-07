/** A numbered section heading: a number chip and the title, on a rule that draws itself in. */
export default function SectionHeading({ n, children, id }: { n: number; children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="sheet-h2">
      <span className="n num">{n}</span>
      <span className="cond text-4xl md:text-5xl">{children}</span>
    </h2>
  );
}

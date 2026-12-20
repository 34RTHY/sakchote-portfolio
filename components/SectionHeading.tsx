interface Props {
  n: number;
  children: React.ReactNode;
  id?: string;
  /** Keep the title inside the section. For a section whose top edge is not a seam between two grounds. */
  inset?: boolean;
  /** "accent" for the seam into a black field. */
  tone?: "ink" | "accent";
}

/** A numbered section title card. By default it sits centred on the section's top edge. */
export default function SectionHeading({ n, children, id, inset = false, tone = "ink" }: Props) {
  return (
    <h2 id={id} className={`sheet-h2 ${inset ? "inset" : ""} ${tone === "accent" ? "tone-accent" : ""}`}>
      <span className="n num">{n}</span>
      <span className="t cond text-[clamp(1.2rem,5.6vw,1.875rem)] md:text-5xl">{children}</span>
    </h2>
  );
}

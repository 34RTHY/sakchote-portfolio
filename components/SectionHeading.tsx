interface Props {
  n: number;
  children: React.ReactNode;
  id?: string;
  /** "accent" for a section that is itself a black field, so its band still stands out. */
  tone?: "ink" | "accent";
}

/** A section's opening band: full width and black, with a vermilion number tag and the title on a leaning slab. */
export default function SectionHeading({ n, children, id, tone = "ink" }: Props) {
  return (
    <h2 id={id} className={`sheet-h2 flip ${tone === "accent" ? "band-accent" : ""}`}>
      <span className="n num">{n}</span>
      <span className="t cond text-[clamp(1.2rem,5.6vw,1.875rem)] md:text-5xl">{children}</span>
    </h2>
  );
}

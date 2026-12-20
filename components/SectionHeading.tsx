interface Props {
  n: number;
  children: React.ReactNode;
  id?: string;
  /**
   * Sit the title across the top edge of its section, where the ground changes tone.
   * Off for a section whose top edge is already marked (About follows the ticker; Contact is a black field).
   */
  seam?: boolean;
}

/** A numbered section heading: a vermilion number tag beside a leaning title slab. */
export default function SectionHeading({ n, children, id, seam = true }: Props) {
  return (
    <h2 id={id} className={`sheet-h2 ${seam ? "seam" : ""}`}>
      <span className="n num">{n}</span>
      <span className="t cond text-[clamp(1.2rem,5.6vw,1.875rem)] md:text-5xl">{children}</span>
    </h2>
  );
}

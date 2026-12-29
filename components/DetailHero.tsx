import BackLink from "@/components/BackLink";

interface Crumb {
  label: string;
  href: string;
}

interface Fact {
  label: string;
  value: React.ReactNode;
  /** Long values (a stack list, a set of links) take the full row. */
  wide?: boolean;
}

interface DetailHeroProps {
  crumbs: Crumb[];
  title: string;
  /** One or two lines under the title. */
  lead?: React.ReactNode;
  /** A short result or status, shown as a vermilion tag. */
  tag?: string;
  facts?: Fact[];
  titleStyle?: React.CSSProperties;
}

/** The black field that opens every inner page: breadcrumb, title slab, lead, and the facts as a status bar. */
export default function DetailHero({ crumbs, title, lead, tag, facts = [], titleStyle }: DetailHeroProps) {
  return (
    <header className="flip relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-7 pb-12 md:pb-14">
        <nav aria-label="Breadcrumb" className="label">
          {crumbs.map((c, i) => (
            <span key={c.href}>
              {i > 0 && <span aria-hidden="true" className="inline-block w-2 h-2 bg-accent mx-2.5 -skew-x-[7deg]" />}
              <BackLink href={c.href} className="hover:text-accent">
                {c.label}
              </BackLink>
            </span>
          ))}
        </nav>

        <h1
          className="title-slab slab stack wipe cond text-[clamp(1.35rem,4.9vw,3.5rem)] mt-6 max-w-full [overflow-wrap:anywhere]"
          style={titleStyle}
        >
          {title}
        </h1>

        {lead && <p className="text-xl md:text-2xl font-semibold mt-8 max-w-4xl leading-snug">{lead}</p>}
        {tag && (
          <p className="mt-4 ml-1">
            <span className="slab slab-accent semi font-bold uppercase tracking-wider text-sm">{tag}</span>
          </p>
        )}

        {facts.length > 0 && (
          <dl className="facts mt-9">
            {facts.map((f) => (
              <div key={f.label} className={f.wide ? "wide" : ""}>
                <dt className="label">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </header>
  );
}

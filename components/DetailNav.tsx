import Link from "next/link";
import Arrow from "@/components/Arrow";

interface NavItem {
  slug: string;
  title: string;
}

interface DetailNavProps {
  prev: NavItem | null;
  next: NavItem | null;
  basePath: string;
}

export default function DetailNav({ prev, next, basePath }: DetailNavProps) {
  if (!prev && !next) return null;

  const cell =
    "block p-4 no-underline transition-colors hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper";

  return (
    <nav
      aria-label="Previous and next"
      className={`mt-16 grid border-[1.5px] border-rule ${prev && next ? "sm:grid-cols-2" : ""}`}
    >
      {prev ? (
        <Link href={`${basePath}/${prev.slug}`} className={`${cell} group`} rel="prev">
          <span className="block text-xs font-semibold uppercase tracking-[0.08em]"><Arrow dir="left" /> Previous</span>
          <span className="block semi font-bold text-lg leading-snug mt-1">{prev.title}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          href={`${basePath}/${next.slug}`}
          className={`${cell} text-right ${prev ? "border-t-[1.5px] sm:border-t-0 sm:border-l-[1.5px] border-rule" : ""}`}
          rel="next"
        >
          <span className="block text-xs font-semibold uppercase tracking-[0.08em]">Next <Arrow dir="right" /></span>
          <span className="block semi font-bold text-lg leading-snug mt-1">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

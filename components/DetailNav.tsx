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
    "group block p-5 no-underline card transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent hover:text-accent-ink hover:-translate-y-1 focus-visible:bg-accent focus-visible:text-accent-ink";

  return (
    <nav
      aria-label="Previous and next"
      className={`mt-16 grid gap-3 ${prev && next ? "sm:grid-cols-2" : ""}`}
    >
      {prev ? (
        <Link href={`${basePath}/${prev.slug}`} className={`${cell} group`} rel="prev">
          <span className="label !text-current opacity-80 inline-flex items-center gap-1.5"><Arrow dir="left" className="transition-transform group-hover:-translate-x-1" /> Previous</span>
          <span className="block semi font-bold text-lg leading-snug mt-1">{prev.title}</span>
        </Link>
      ) : null}
      {next ? (
        <Link
          href={`${basePath}/${next.slug}`}
          className={`${cell} text-right `}
          rel="next"
        >
          <span className="label !text-current opacity-80 inline-flex items-center gap-1.5">Next <Arrow dir="right" className="transition-transform group-hover:translate-x-1" /></span>
          <span className="block semi font-bold text-lg leading-snug mt-1">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

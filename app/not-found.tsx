import Link from "next/link";

export const metadata = { title: "Page not found | Sakchote Khemmarach" };

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-24 min-h-[70vh]">
      <h1 className="cond text-[clamp(5rem,20vw,6rem)] text-accent num">404</h1>
      <div className="draw h-[3px] bg-rule mt-4" aria-hidden="true" />
      <p className="semi text-xl md:text-2xl font-semibold mt-4 measure">
        Page not found. This part number does not exist in the datasheet.
      </p>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link href="/" className="btn btn-primary">
          Back to the datasheet
        </Link>
        <Link href="/projects" className="btn btn-ghost">
          All projects
        </Link>
      </div>
    </div>
  );
}

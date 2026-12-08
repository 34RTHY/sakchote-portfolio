import Link from "next/link";
import { socialLinks } from "@/data/social";
import { siteConfig } from "@/data/config";
import PersonaSwitch from "@/components/PersonaSwitch";

export default function Footer() {
  return (
    <footer className="flip border-t border-hair">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end text-sm">
        <div className="space-y-2">
          <p className="font-semibold">
            {siteConfig.fullName} · Datasheet {siteConfig.partNumber}
            {process.env.NEXT_PUBLIC_BUILD_SHA && (
              <span className="num text-ink-2 font-normal"> · build {process.env.NEXT_PUBLIC_BUILD_SHA.slice(0, 7)}</span>
            )}
          </p>
          <p className="text-ink-2 flex flex-wrap gap-x-4 gap-y-1">
            {socialLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="hover:text-accent"
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.icon === "email" ? "Email" : l.label}
              </a>
            ))}
            <Link href="/uses" className="hover:text-accent">Uses</Link>
            <a href="/llms.txt" className="hover:text-accent">llms.txt</a>
          </p>
        </div>
        <PersonaSwitch compact />
      </div>
      <div className="max-w-6xl mx-auto px-5 md:px-8 pb-8 text-xs text-ink-2">
        <p className="only-datasheet">Specifications subject to change without notice. Handle with curiosity.</p>
        <p className="only-night-shift">Filed after midnight. If this page is down, the pager already knows.</p>
        <div className="only-blueprint title-block num">
          <span><b>Drawn</b> S. Khemmarach</span>
          <span><b>Dwg no.</b> {siteConfig.partNumber}</span>
          <span><b>Sheet</b> 1 of 1</span>
          <span><b>Units</b> rem</span>
          <span><b>Tolerance</b> ±1 px</span>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { socialLinks } from "@/data/social";
import { siteConfig } from "@/data/config";
import PersonaSwitch from "@/components/PersonaSwitch";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-rule mt-8">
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
    </footer>
  );
}

import Link from "next/link";
import { usesCategories } from "@/data/uses";
import { siteConfig } from "@/data/config";
import Arrow from "@/components/Arrow";
import BackLink from "@/components/BackLink";
import DetailHero from "@/components/DetailHero";

export function generateMetadata() {
  return {
    title: `Uses | ${siteConfig.fullName}`,
    alternates: { canonical: "/uses" },
    description: "Tools, hardware, and software I use day-to-day.",
  };
}

export default function UsesPage() {
  return (
    <>
      <DetailHero
        crumbs={[
          { label: siteConfig.partNumber, href: "/" },
          { label: "About", href: "/#about" },
        ]}
        title="Uses"
        lead="Tools, hardware, and software I use day-to-day."
      />
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-16">

      <div className="space-y-12">
        {usesCategories.map((category, i) => (
          <section key={category.name} aria-labelledby={`uses-${i}`}>
            <h2 id={`uses-${i}`} className="sheet-h3 cond text-2xl">
              {category.name}
            </h2>
            <table className="spec">
              <caption>
                Table {i + 1}. {category.name}.
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="w-1/3">Tool</th>
                  <th scope="col">What it is for</th>
                </tr>
              </thead>
              <tbody>
                {category.items.map((item) => (
                  <tr key={item.name}>
                    <td className="font-bold">
                      {item.name}
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.name} website (opens in a new tab)`}
                          className="ml-2 text-accent no-underline hover:underline"
                        >
                          <Arrow dir="out" />
                        </a>
                      )}
                    </td>
                    <td className="text-ink-2">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      </div>
    </>
  );
}

import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";
import { awardParts } from "@/lib/awards";

export default function AwardsSection() {
  if (awards.length === 0 && certifications.length === 0) return null;

  return (
    <section id="awards" aria-labelledby="awards-h" className="max-w-6xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
      <SectionHeading n={5} id="awards-h">Awards</SectionHeading>

      {awards.length > 0 && (
        <>
          <ol className="card-rows each md:!grid-cols-2 gap-x-5 reveal [--tag-w:6.25rem] md:[--tag-w:8.5rem]">
            {awards.map((a) => {
              const { placing, name, placed } = awardParts(a);
              return (
                <li key={a.slug} id={`award-${a.slug}`} className="grid">
                  <Link href={`/awards/${a.slug}`} className={`card-row ${placed ? "" : "minor"}`}>
                    <span className="tag px-2 py-3 text-center">
                      <span className="upright stamp text-[0.7rem] md:text-[0.8rem] leading-tight">{placing}</span>
                    </span>
                    <span className="body">
                      <span className="upright">
                        <span className="cond text-lg md:text-xl block leading-tight">{name}</span>
                        <span className="block text-[0.95rem] mt-1.5 leading-snug">{a.detail}</span>
                        <span className="meta semi num text-sm font-semibold uppercase tracking-wider block mt-2">
                          {a.event} <span aria-hidden="true">/</span> {a.date}
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <p className="text-sm text-ink-2 mt-5">Pick a result for the write-up.</p>
        </>
      )}

      {certifications.length > 0 && (
        <table className="spec mt-10">
          <caption>Table 2. Certifications.</caption>
          <thead>
            <tr>
              <th scope="col">Certification</th>
              <th scope="col">Issuer</th>
              <th scope="col">Date</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map((c) => (
              <tr key={c.name}>
                <td className="font-semibold">
                  {c.credentialUrl ? (
                    <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-accent">
                      {c.name}
                    </a>
                  ) : (
                    c.name
                  )}
                </td>
                <td className="text-sm">{c.issuer}</td>
                <td className="num text-sm">{c.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

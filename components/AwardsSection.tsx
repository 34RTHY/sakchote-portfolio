import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { awards } from "@/data/awards";
import { certifications } from "@/data/certifications";

export default function AwardsSection() {
  if (awards.length === 0 && certifications.length === 0) return null;

  return (
    <section id="awards" aria-labelledby="awards-h" className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <SectionHeading n={5} id="awards-h">Awards</SectionHeading>

      {awards.length > 0 && (
        <div className="overflow-x-auto reveal">
          <table className="spec min-w-[40rem]">
            <caption>Table 3. Awards and recognition. Select a row for details.</caption>
            <thead>
              <tr>
                <th scope="col" className="w-24">Date</th>
                <th scope="col">Award</th>
                <th scope="col" className="w-48">Organiser</th>
              </tr>
            </thead>
            <tbody>
              {awards.map((a) => (
                <tr key={a.slug} className="go">
                  <td className="num text-sm text-ink-2 whitespace-nowrap">{a.date}</td>
                  <td>
                    <Link href={`/awards/${a.slug}`} className="font-semibold block">
                      {a.title}
                    </Link>
                    <span className="block text-sm text-ink-2 mt-0.5">{a.detail}</span>
                  </td>
                  <td className="text-sm">{a.event}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {certifications.length > 0 && (
        <table className="spec mt-10">
          <caption>Table 4. Certifications.</caption>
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

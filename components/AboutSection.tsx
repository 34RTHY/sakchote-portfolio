import SectionHeading from "@/components/SectionHeading";
import StatHud from "@/components/StatHud";
import PersonaSwitch from "@/components/PersonaSwitch";
import { skillCategories } from "@/data/skills";

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-h" className="max-w-6xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
      <SectionHeading n={1} id="about-h" seam={false}>About</SectionHeading>
      {/* Counts taken from the data files; each cell jumps to its section */}
      <div className="reveal mb-12">
        <StatHud />
      </div>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4 text-[1.0625rem] leading-relaxed measure reveal">
          <p>
            I build <strong className="ink-line">backend systems, AI pipelines, and production infrastructure</strong>.
            My work includes an AI exam grading platform processing thousands of
            handwritten exams for Chulalongkorn University, a hybrid Kubernetes
            cluster spanning home servers and cloud edge nodes with zero open ports,
            and a C2C marketplace with custom escrow payments built in Go.
          </p>
          <p className="text-ink-2">
            I am a fullstack engineering intern at Agoda, after an internship at Omise
            earlier in 2026. Before that I co-authored a
            peer-reviewed paper presented at IEEE TALE 2025 in Macao, placed in the top 10
            nationally at Thailand Cyber Top Talent 2025, and placed in several hackathons.
          </p>
          <p className="text-ink-2">
            Most of my work is backend: job queues that survive retries and pod restarts,
            vector search for few-shot grading, and infrastructure managed with Terraform,
            Ansible and GitOps.
          </p>
          <p className="text-ink-2">
            Second-year Electrical Engineering student at Chulalongkorn University,
            specializing in Communication Engineering.
          </p>
          <div className="pt-6">
            <PersonaSwitch />
          </div>
        </div>

        <table className="spec self-start reveal">
          <caption>Table 1. Technical specifications.</caption>
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">Tools</th>
            </tr>
          </thead>
          <tbody>
            {skillCategories.map((c) => (
              <tr key={c.name}>
                <th scope="row" className="text-[0.95rem]">{c.name}</th>
                <td className="text-[0.95rem] leading-relaxed">{c.skills.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

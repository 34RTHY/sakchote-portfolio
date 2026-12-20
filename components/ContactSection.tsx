"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import SocialIcon from "@/components/SocialIcon";
import CopyButton from "@/components/CopyButton";
import { socialLinks } from "@/data/social";
import { siteConfig } from "@/data/config";
import { certifications } from "@/data/certifications";
import Arrow from "@/components/Arrow";

export default function ContactSection() {
  const emailLink = socialLinks.find((l) => l.icon === "email");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    try {
      const res = await fetch("https://formspree.io/f/mlgwkpkr", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-h" className="flip relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pb-14 md:pb-20">
        <SectionHeading n={6} id="contact-h" tone="accent">Contact</SectionHeading>
        <p className="text-[1.0625rem] measure mb-10">
          Have a project in mind, an internship opportunity, or just want to talk? I&apos;d love to hear from you.
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="reveal">
            <table className="spec">
              <caption>Table {certifications.length > 0 ? 3 : 2}. Ordering information.</caption>
              <thead>
                <tr>
                  <th scope="col">Channel</th>
                  <th scope="col">Address</th>
                </tr>
              </thead>
              <tbody>
                {socialLinks.map((l) => (
                  <tr key={l.label}>
                    <th scope="row" className="text-sm">
                      <span className="inline-flex items-center gap-2">
                        <SocialIcon type={l.icon} className="w-4 h-4" />
                        {l.icon === "email" ? "Email" : l.label}
                      </span>
                    </th>
                    <td className="text-sm">
                      <span className="flex items-center justify-between gap-2">
                        <a
                          href={l.href}
                          className="text-accent font-semibold break-all"
                          {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {l.icon === "email" ? l.label : l.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        </a>
                        {l.icon === "email" && emailLink && <CopyButton text={emailLink.label} />}
                      </span>
                    </td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="text-sm">Resume</th>
                  <td className="text-sm">
                    <a href={siteConfig.resumePath} className="text-accent font-semibold">
                      resume.pdf
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="text-sm">Status</th>
                  <td className="text-sm font-semibold">{siteConfig.availability}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card reveal p-5 md:p-7">
            {status === "sent" ? (
              <div role="status" className="py-8">
                <p className="cond text-3xl">Message sent</p>
                <p className="mt-2 text-ink-2">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <button onClick={() => setStatus("idle")} className="btn btn-ghost mt-6">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="cond text-2xl">Send a message</h3>
                <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">
                    Name
                    <input type="text" name="name" required autoComplete="name" className="field mt-1 font-normal" />
                  </label>
                  <label className="block text-sm font-semibold">
                    Email
                    <input type="email" name="email" required autoComplete="email" className="field mt-1 font-normal" />
                  </label>
                </div>
                <label className="block text-sm font-semibold">
                  Message
                  <textarea name="message" required rows={5} className="field mt-1 font-normal resize-y" />
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" disabled={status === "sending"} className="btn btn-primary">
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                  {status === "error" && (
                    <p role="alert" className="text-sm font-semibold text-accent">
                      The message did not send. Please email me directly instead.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

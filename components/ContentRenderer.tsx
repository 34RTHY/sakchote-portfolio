import Image from "next/image";
import type { ContentBlock, AttachmentKind, DiagramId } from "@/data/content";
import ImageLightbox from "@/components/ImageLightbox";
import BatchQueue from "@/components/diagrams/BatchQueue";

const diagrams: Record<DiagramId, React.ComponentType> = { "batch-queue": BatchQueue };
import Arrow from "@/components/Arrow";

interface ContentRendererProps {
  content: ContentBlock[];
  /** Number of the first figure in this content, so captions continue a page's running count. */
  figureStart?: number;
  /** Number of the first table in this content; captions count from here. */
  tableStart?: number;
}

const kindIcons: Record<AttachmentKind, { icon: string; label: string }> = {
  slides: { label: "Slides", icon: "M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5" },
  paper: { label: "Paper", icon: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" },
  github: { label: "Code", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
  video: { label: "Video", icon: "m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" },
  website: { label: "Website", icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" },
  pdf: { label: "PDF", icon: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" },
  file: { label: "File", icon: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" },
};

/** Count the figures a content list will render, so later figures on the page can continue the numbering. */
export function countFigures(content: ContentBlock[] = []): number {
  return content.reduce(
    (n, b) => n + (b.type === "image" || b.type === "diagram" ? 1 : b.type === "gallery" ? b.images.length : 0),
    0
  );
}

function Caption({ n, text }: { n: number; text?: string }) {
  return (
    <figcaption className="mt-2 text-sm text-ink-2">
      <span className="font-semibold text-ink">Figure {n}.</span>
      {text ? ` ${text}` : ""}
    </figcaption>
  );
}

export default function ContentRenderer({ content, figureStart = 1, tableStart = 1 }: ContentRendererProps) {
  let figure = figureStart - 1;

  return (
    <div className="space-y-6">
      {content.map((block, i) => {
        if (block.type === "text") {
          return (
            <p key={i} className="text-[1.0625rem] leading-relaxed">
              {block.value}
            </p>
          );
        }
        if (block.type === "heading") {
          return (
            <h2 key={i} className="semi font-bold text-2xl leading-tight border-b border-rule pb-1 pt-6">
              {block.value}
            </h2>
          );
        }
        if (block.type === "image") {
          const n = ++figure;
          return (
            <figure key={i}>
              <ImageLightbox src={block.src} alt={block.caption || `Figure ${n}`}>
                <div className="plate p-2">
                  <Image
                    src={block.src}
                    alt={block.caption || ""}
                    width={1200}
                    height={800}
                    sizes="(min-width: 768px) 700px, 100vw"
                    className="w-full h-auto"
                  />
                </div>
              </ImageLightbox>
              <Caption n={n} text={block.caption} />
            </figure>
          );
        }
        if (block.type === "gallery") {
          return (
            <div key={i}>
              {block.title && (
                <h3 className="cond text-2xl border-b-2 border-rule pb-1 mb-4">
                  {block.title}
                </h3>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                {block.images.map((img, j) => {
                  const n = ++figure;
                  return (
                    <figure key={j}>
                      <ImageLightbox src={img.src} alt={img.caption || `Figure ${n}`}>
                        <div className="plate h-48 md:h-56 relative overflow-hidden">
                          <Image
                            src={img.src}
                            alt={img.caption || ""}
                            fill
                            sizes="(min-width: 640px) 340px, 100vw"
                            className="object-cover"
                          />
                        </div>
                      </ImageLightbox>
                      <Caption n={n} text={img.caption} />
                    </figure>
                  );
                })}
              </div>
            </div>
          );
        }
        if (block.type === "diagram") {
          const Diagram = diagrams[block.id];
          const n = ++figure;
          return (
            <figure key={i} className="diagram-figure">
              <Diagram />
              <figcaption className="mt-3 text-sm text-ink-2">
                <span className="font-semibold text-ink">Figure {n}.</span> {block.caption}
              </figcaption>
              {block.steps && (
                <ol className="list-decimal marker:text-accent marker:font-bold pl-6 mt-3 space-y-1 text-[0.95rem] leading-snug">
                  {block.steps.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              )}
            </figure>
          );
        }
        if (block.type === "attachments") {
          return (
            <table key={i} className="spec">
              <caption>Table {tableStart + content.slice(0, i).filter((b) => b.type === "attachments").length}. {block.title ? `${block.title}. ` : ""}Opens in a new tab.</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-24 sm:w-32">Type</th>
                  <th scope="col">Document</th>
                </tr>
              </thead>
              <tbody>
                {block.items.map((item, j) => {
                  const { icon, label } = kindIcons[item.kind];
                  return (
                    <tr key={j} className="go">
                      <td className="text-sm">
                        <span className="inline-flex items-center gap-2">
                          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                          </svg>
                          {label}
                        </span>
                      </td>
                      <td className="[overflow-wrap:anywhere]">
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-semibold">
                          {item.label} <Arrow dir="out" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          );
        }
        return null;
      })}
    </div>
  );
}

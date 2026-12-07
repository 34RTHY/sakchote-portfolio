import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";

export const alt = `${siteConfig.fullName} — Datasheet ${siteConfig.partNumber}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const companies = experience
  .map((e) => {
    const short = e.company.match(/\(([^)]+)\)$/);
    return short ? short[1] : e.company;
  })
  .join(" · ");

// Static Archivo instances (OFL), bundled so the image matches the site's type.
// next.config.ts traces this folder into the standalone build.
const fontDir = join(process.cwd(), "app/_og-fonts");

export default async function Image() {
  const [first, ...rest] = siteConfig.fullName.split(" ");
  const [heavy, semi, display] = await Promise.all([
    readFile(join(fontDir, "archivo-xcond-800.ttf")),
    readFile(join(fontDir, "archivo-600.ttf")),
    readFile(join(fontDir, "archivo-display-800.ttf")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
          color: "#141414",
          fontFamily: "Archivo",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#D0122F",
            color: "#ffffff",
            padding: "20px 64px",
            fontSize: 44,
            fontFamily: "Archivo Condensed",
            fontWeight: 800,
          }}
        >
          <span>{siteConfig.partNumber}</span>
          <span style={{ fontSize: 24, fontFamily: "Archivo", fontWeight: 600 }}>{siteConfig.revisionDate}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "34px 64px 0" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 138,
              fontFamily: "Archivo Display",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -5,
            }}
          >
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </div>
          <div style={{ display: "flex", height: 6, backgroundColor: "#141414", marginTop: 24 }} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, marginTop: 20, maxWidth: 1060 }}>
            {siteConfig.summary}
          </div>
          <div style={{ display: "flex", fontSize: 40, fontFamily: "Archivo Display", fontWeight: 800, color: "#D0122F", marginTop: 14, letterSpacing: -1 }}>
            {companies}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Condensed", data: heavy, weight: 800, style: "normal" },
        { name: "Archivo", data: semi, weight: 600, style: "normal" },
        { name: "Archivo Display", data: display, weight: 800, style: "normal" },
      ],
    }
  );
}

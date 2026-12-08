import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/config";
import { experience } from "@/data/experience";

export const alt = `${siteConfig.fullName}, datasheet ${siteConfig.partNumber}`;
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
  const [semi, display] = await Promise.all([
    readFile(join(fontDir, "archivo-600.ttf")),
    readFile(join(fontDir, "archivo-display-800.ttf")),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: "#131211", color: "#f4f0e6", fontFamily: "Archivo" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "36px 64px 0" }}>
          <div style={{ display: "flex", backgroundColor: "#ff4a1f", color: "#131211", padding: "6px 18px", fontSize: 34, fontFamily: "Archivo Display", fontWeight: 800, transform: "skewX(-7deg)" }}>
            {siteConfig.partNumber}
          </div>
          <span style={{ fontSize: 24, fontWeight: 600 }}>{siteConfig.revisionDate}</span>
        </div>
        <div style={{ display: "flex", marginTop: 40 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#f4f0e6",
              color: "#131211",
              padding: "18px 56px 22px 64px",
              fontSize: 118,
              fontFamily: "Archivo Display",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -3,
              textTransform: "uppercase",
              transform: "skewX(-7deg)",
              marginLeft: -24,
              boxShadow: "14px 14px 0 #ff4a1f",
            }}
          >
            <span>{first}</span>
            <span>{rest.join(" ")}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "44px 64px 0" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, maxWidth: 1060 }}>{siteConfig.summary}</div>
          <div style={{ display: "flex", fontSize: 38, fontFamily: "Archivo Display", fontWeight: 800, color: "#ff4a1f", marginTop: 14, textTransform: "uppercase" }}>
            {companies}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: semi, weight: 600, style: "normal" },
        { name: "Archivo Display", data: display, weight: 800, style: "normal" },
      ],
    }
  );
}

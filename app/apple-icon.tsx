import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the SK slab on black. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#131211" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 132,
            height: 104,
            background: "#f4f0e6",
            color: "#131211",
            fontSize: 64,
            fontWeight: 900,
            transform: "skewX(-7deg)",
            boxShadow: "10px 10px 0 #ff4a1f",
          }}
        >
          SK
        </div>
      </div>
    ),
    size
  );
}

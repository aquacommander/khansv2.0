import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.legalName} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card (WhatsApp, LinkedIn, X, Slack…), rendered at build time. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/media/brand/logo-on-dark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "72px 88px",
          background: "linear-gradient(135deg, #0c0d09 0%, #101a33 100%)",
          color: "#f3f2ee",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logoSrc} width={400} height={322} alt="" style={{ marginRight: 72 }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 30, color: "#f26a1b", letterSpacing: 2, textTransform: "uppercase" }}>
            {site.tagline}
          </div>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>
            Grow, protect, and succeed online.
          </div>
          <div style={{ fontSize: 28, color: "rgba(243,242,238,0.72)", marginTop: 28, lineHeight: 1.35 }}>
            Google Business Profile · Reviews &amp; Reputation · B2B Leads · AI &amp; Web
          </div>
        </div>
      </div>
    ),
    size,
  );
}

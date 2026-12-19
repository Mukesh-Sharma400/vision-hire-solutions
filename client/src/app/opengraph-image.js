import { ImageResponse } from "next/og";
import { company } from "./data/site";

export const alt = company.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shown when a link to the site is shared
export default function PreviewImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 90,
        color: "white",
        background: "#0a4a45",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
        <div style={{ fontSize: 84, lineHeight: 1.05 }}>{company.name}</div>
        <div style={{ fontSize: 36, marginTop: 28, color: "#ffb52e" }}>
          {company.tagline}
        </div>
      </div>
      <svg width="340" height="340" viewBox="0 0 64 64">
        <path
          d="M32 2C49 17 58 29 58 40a26 22 0 0 1-52 0C6 29 15 17 32 2Z"
          fill="#2a9486"
        />
        <ellipse cx="32" cy="40" rx="18" ry="15" fill="#ffb52e" />
        <circle cx="32" cy="40" r="10" fill="#07332f" />
        <circle cx="36" cy="36" r="3.2" fill="white" />
      </svg>
    </div>,
    size,
  );
}

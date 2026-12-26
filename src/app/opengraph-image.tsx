import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { resume } from "@/content/resume";

export const alt = `${resume.name}: ${resume.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [font, deskFile] = await Promise.all([
    readFile(join(process.cwd(), "src/app/fonts/gabarito-bold.woff")),
    readFile(join(process.cwd(), "public/images/desk/desk-light.svg"), "utf8"),
  ]);
  // A still picture: without its animations, the line on the monitor is fully drawn.
  const desk = deskFile.replace(/<style>[\s\S]*?<\/style>/, "");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#f0e4d2", color: "#1b262d", fontFamily: "Gabarito" }}>
        <img
          alt=""
          src={`data:image/svg+xml;base64,${Buffer.from(desk).toString("base64")}`}
          width={1200}
          height={540}
          style={{ position: "absolute", left: 0, top: 118 }}
        />
        <div style={{ position: "absolute", left: 24, right: 24, top: 22, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 42, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{resume.tagline}</div>
          <div style={{ fontSize: 28, color: "#4a5a64" }}>{`${resume.name}, data science portfolio`}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Gabarito", data: font, weight: 700 }] },
  );
}

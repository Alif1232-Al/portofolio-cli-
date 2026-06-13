import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Alif Afriza — Cybersecurity & Data Science Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(
      "https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxTOlOV.woff2",
      { next: { revalidate: 86400 } }
    );
    if (res.ok) return res.arrayBuffer();
  } catch {}
  return null;
}

export default async function Image() {
  const fontData = await loadFont();

  const fonts = fontData
    ? [{ name: "JetBrains Mono", data: fontData, style: "normal" as const }]
    : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0a0a0a",
          fontFamily: '"JetBrains Mono", monospace',
          overflow: "hidden",
        }}
      >
        {/* Grid pattern background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            gap: "40px",
            padding: "40px",
            opacity: 0.04,
          }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: "100%",
                height: "1px",
                backgroundColor: "#00f0ff",
              }}
            />
          ))}
        </div>

        {/* Terminal window */}
        <div
          style={{
            position: "absolute",
            top: "32px",
            left: "32px",
            right: "32px",
            bottom: "32px",
            display: "flex",
            flexDirection: "column",
            border: "2px solid #1a2a2a",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 18px",
              backgroundColor: "#111318",
              borderBottom: "1px solid #1a2a2a",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: "#ff5f56",
              }}
            />
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: "#ffbd2e",
              }}
            />
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: "#27c93f",
              }}
            />
            <div
              style={{
                flex: 1,
                textAlign: "center",
                color: "#555",
                fontSize: "13px",
                letterSpacing: "0.1em",
              }}
            >
              bash — root@portfolio
            </div>
          </div>

          {/* Terminal body */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "48px 56px",
              gap: "24px",
              backgroundColor: "#0a0a0a",
            }}
          >
            {/* Boot text */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <div style={{ color: "#555", fontSize: "14px" }}>
                [ SYSTEM BOOT SEQUENCE INITIATED ]
              </div>
              <div style={{ color: "#555", fontSize: "14px" }}>
                [ OK ] Portfolio OS v1.0 loaded
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                width: "100%",
                height: "1px",
                backgroundColor: "#1a2a2a",
              }}
            />

            {/* Prompt */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ color: "#00f0ff", fontSize: "18px" }}>
                root@portfolio:~$
              </span>
              <span style={{ color: "#34d399", fontSize: "18px" }}>
                whoami
              </span>
            </div>

            {/* Name - big */}
            <div
              style={{
                fontSize: "80px",
                fontWeight: "bold",
                color: "#ffffff",
                lineHeight: "1",
                letterSpacing: "-0.02em",
              }}
            >
              ALIF AFRIZA
            </div>

            {/* Divider */}
            <div
              style={{
                width: "100%",
                height: "1px",
                background:
                  "linear-gradient(90deg, #00f0ff, #7b00ff, transparent)",
              }}
            />

            {/* Tags */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <div
                style={{
                  color: "#34d399",
                  fontSize: "16px",
                  padding: "6px 18px",
                  border: "1px solid #34d399",
                  borderRadius: "999px",
                }}
              >
                Cybersecurity
              </div>
              <div
                style={{
                  color: "#00f0ff",
                  fontSize: "16px",
                  padding: "6px 18px",
                  border: "1px solid #00f0ff",
                  borderRadius: "999px",
                }}
              >
                Web Development
              </div>
              <div
                style={{
                  color: "#a78bfa",
                  fontSize: "16px",
                  padding: "6px 18px",
                  border: "1px solid #a78bfa",
                  borderRadius: "999px",
                }}
              >
                Data Science
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "4px",
              }}
            >
              <span style={{ color: "#555", fontSize: "14px" }}>
                Semester 6 • Teknik Informatika •
              </span>
              <span style={{ color: "#00f0ff", fontSize: "14px" }}>
                alifafriza.vercel.app
              </span>
            </div>
          </div>
        </div>

        {/* Accent glow top-left */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            left: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            backgroundColor: "rgba(0, 240, 255, 0.04)",
          }}
        />
        {/* Accent glow bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            right: "-100px",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            backgroundColor: "rgba(123, 0, 255, 0.04)",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}

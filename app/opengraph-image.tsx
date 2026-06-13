import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Alif Afriza — Cybersecurity & Data Science Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#0a0a0a",
          fontFamily: "monospace",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Scanline overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.03) 2px, rgba(0,240,255,0.03) 4px)",
            pointerEvents: "none",
          }}
        />

        {/* Terminal window */}
        <div
          style={{
            margin: "40px",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            border: "1px solid rgba(59,73,75,0.4)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 0 60px rgba(0,240,255,0.1), 0 0 120px rgba(123,0,255,0.05)",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "14px 20px",
              backgroundColor: "#161616",
              borderBottom: "1px solid rgba(59,73,75,0.3)",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#ff5f56",
                boxShadow: "0 0 8px rgba(255,95,86,0.5)",
              }}
            />
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#ffbd2e",
                boxShadow: "0 0 8px rgba(255,189,46,0.4)",
              }}
            />
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: "#27c93f",
                boxShadow: "0 0 8px rgba(39,201,63,0.4)",
              }}
            />
            <div
              style={{
                flex: 1,
                textAlign: "center",
                color: "#9ca3af",
                fontSize: "14px",
                letterSpacing: "0.05em",
              }}
            >
              bash — portfolio@kali
            </div>
          </div>

          {/* Terminal body */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "40px 50px",
              gap: "20px",
            }}
          >
            {/* Prompt line */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: "#dbfcff", fontSize: "18px" }}>
                root@portfolio:~$
              </span>
              <span style={{ color: "#34d399", fontSize: "18px" }}>whoami</span>
            </div>

            {/* Name */}
            <div
              style={{
                fontSize: "72px",
                fontWeight: "bold",
                color: "#dbfcff",
                lineHeight: "1",
                textShadow: "0 0 30px rgba(0,240,255,0.3), 0 0 60px rgba(0,240,255,0.1)",
              }}
            >
              ALIF AFRIZA
            </div>

            {/* Divider */}
            <div
              style={{
                width: "100%",
                height: "1px",
                background: "linear-gradient(90deg, rgba(0,240,255,0.4), rgba(123,0,255,0.2), transparent)",
              }}
            />

            {/* Subtitle */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  color: "#34d399",
                  fontSize: "18px",
                  padding: "6px 16px",
                  border: "1px solid rgba(52,211,153,0.3)",
                  borderRadius: "999px",
                  backgroundColor: "rgba(52,211,153,0.08)",
                }}
              >
                Cybersecurity
              </span>
              <span
                style={{
                  color: "#67e8f9",
                  fontSize: "18px",
                  padding: "6px 16px",
                  border: "1px solid rgba(103,232,249,0.3)",
                  borderRadius: "999px",
                  backgroundColor: "rgba(103,232,249,0.08)",
                }}
              >
                Web Development
              </span>
              <span
                style={{
                  color: "#a78bfa",
                  fontSize: "18px",
                  padding: "6px 16px",
                  border: "1px solid rgba(167,139,250,0.3)",
                  borderRadius: "999px",
                  backgroundColor: "rgba(167,139,250,0.08)",
                }}
              >
                Data Science
              </span>
            </div>

            {/* Bottom info */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "8px",
              }}
            >
              <span style={{ color: "#9ca3af", fontSize: "15px" }}>
                Semester 6 • Teknik Informatika •
              </span>
              <span
                style={{
                  color: "#dbfcff",
                  fontSize: "15px",
                  fontWeight: "600",
                }}
              >
                alifafriza.dev
              </span>
            </div>
          </div>
        </div>

        {/* Corner accent */}
        <div
          style={{
            position: "absolute",
            bottom: "0",
            right: "0",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle at bottom right, rgba(0,240,255,0.08), transparent 70%)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}

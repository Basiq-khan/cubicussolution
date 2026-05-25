import { designTokens } from "../../constants/designTokens";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export const Stats: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isMini = useMediaQuery("(max-width: 480px)");

  return (
    <section style={{ padding: isMobile ? "0 20px 80px" : "0 48px 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            padding: isMobile ? "40px 24px" : "64px 80px",
            borderRadius: 24,
            background:
              "linear-gradient(135deg, rgba(22,52,89,0.45) 0%, rgba(9,20,42,0.7) 100%)",
            border: `1px solid ${designTokens.borderAcc}`,
            display: "grid",
            gridTemplateColumns: isMini ? "1fr" : isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
            gap: isMobile ? 28 : 40,
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -80,
              left: "50%",
              transform: "translateX(-50%)",
              width: 600,
              height: 400,
              background:
                "radial-gradient(ellipse, rgba(59,130,246,0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          {[
            ["20+", "Years of Excellence"],
            ["500+", "Projects Completed"],
            ["200+", "Happy Clients"],
            ["9", "Core Services"],
          ].map(([n, l]) => (
            <div key={n} style={{ position: "relative" }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: isMobile ? 38 : 54,
                  fontWeight: 800,
                  background:
                    "linear-gradient(135deg, #93c5fd, #3b82f6, #818cf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                }}
              >
                {n}
              </div>
              <div style={{ color: designTokens.muted, fontSize: 13, marginTop: 8 }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


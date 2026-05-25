import { ArrowRight } from "lucide-react";
import { designTokens } from "../../constants/designTokens";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export const Hero: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 991px)");
  const isMini = useMediaQuery("(max-width: 480px)");

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: isMobile ? 88 : 68,
        paddingBottom: isMobile ? 64 : 0,
      }}
    >
      {/* Background glows */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 12% 65%, rgba(29,78,216,0.22) 0%, transparent 52%), radial-gradient(ellipse at 90% 15%, rgba(99,102,241,0.1) 0%, transparent 48%)",
          pointerEvents: "none",
        }}
      />
      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(15,32,56,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(15,32,56,0.55) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />
      {/* Bottom fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          background: `linear-gradient(transparent, ${designTokens.bg})`,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: isMobile ? "0 20px" : "0 48px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 48 : 80,
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Left */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 18px",
              borderRadius: 100,
              border: `1px solid ${designTokens.borderAcc}`,
              background: "rgba(59,130,246,0.09)",
              marginBottom: isMobile ? 24 : 32,
              animation: "fadeUp 0.7s ease both",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#22c55e",
                display: "inline-block",
                boxShadow: "0 0 8px #22c55e",
              }}
            />
            <span
              style={{
                color: designTokens.muted,
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              US-Based Digital Agency
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(34px, 5.5vw, 82px)",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.028em",
              marginBottom: 20,
              animation: "fadeUp 0.7s 0.1s ease both",
            }}
          >
            Creative Solutions
            <br />
            <GradientText from="#93c5fd" to="#818cf8">
              That Actually Work
            </GradientText>
          </h1>

          <p
            style={{
              fontSize: isMobile ? 15 : 17,
              color: designTokens.muted,
              lineHeight: 1.7,
              maxWidth: 490,
              marginBottom: 32,
              animation: "fadeUp 0.7s 0.2s ease both",
            }}
          >
            We help businesses build stronger brands through smart design, clean
            code, and digital strategies that bring real, measurable results.
          </p>

          <div
            style={{
              display: "flex",
              gap: 14,
              flexWrap: "wrap",
              animation: "fadeUp 0.7s 0.3s ease both",
            }}
          >
            <a
              href="#contact"
              style={{
                padding: isMini ? "12px 24px" : "13px 32px",
                borderRadius: 10,
                background: `linear-gradient(135deg, ${designTokens.blue}, ${designTokens.blueDark})`,
                color: "#fff",
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 6px 28px rgba(59,130,246,0.4)",
                fontFamily: "'Syne', sans-serif",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              Get Started <ArrowRight size={15} />
            </a>
            <a
              href="#portfolio"
              style={{
                padding: isMini ? "12px 24px" : "13px 32px",
                borderRadius: 10,
                border: `1px solid ${designTokens.borderAcc}`,
                color: designTokens.text,
                textDecoration: "none",
                fontSize: 15,
                fontWeight: 500,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(59,130,246,0.08)";
                e.currentTarget.style.borderColor = designTokens.blue;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = designTokens.borderAcc;
              }}
            >
              View Portfolio
            </a>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: isMobile ? 24 : 44,
              flexWrap: "wrap",
              marginTop: isMobile ? 48 : 64,
              paddingTop: isMobile ? 32 : 44,
              borderTop: `1px solid ${designTokens.border}`,
              animation: "fadeUp 0.7s 0.45s ease both",
            }}
          >
            {[
              ["20+", "Years Experience"],
              ["500+", "Projects Delivered"],
              ["200+", "Happy Clients"],
            ].map(([n, l]) => (
              <div key={n} style={{ minWidth: isMini ? 120 : "auto" }}>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: isMobile ? 28 : 36,
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #93c5fd, #3b82f6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {n}
                </div>
                <div style={{ fontSize: 12, color: designTokens.dim, marginTop: 3 }}>
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – floating card stack */}
        <div style={{ position: "relative", height: isMobile ? 440 : 520, marginTop: isMobile ? 32 : 0 }}>
          {/* Main card */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: isMini ? 290 : 340,
              padding: isMini ? "24px 20px" : "36px",
              borderRadius: 22,
              border: `1px solid ${designTokens.borderAcc}`,
              background: "rgba(6,18,38,0.85)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 30px 80px rgba(29,78,216,0.22)",
              animation: "floatA 5s ease-in-out infinite",
              zIndex: 5,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginBottom: 26,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  background: `linear-gradient(135deg, ${designTokens.blue}, #4f46e5)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                }}
              >
                ✦
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    color: designTokens.text,
                  }}
                >
                  Project Launched
                </div>
                <div style={{ fontSize: 12, color: designTokens.dim }}>
                  Design & Development
                </div>
              </div>
            </div>
            {/* Progress bar */}
            <div
              style={{
                height: 5,
                borderRadius: 3,
                background: designTokens.bgCard2,
                marginBottom: 7,
              }}
            >
              <div
                style={{
                  width: "88%",
                  height: "100%",
                  borderRadius: 3,
                  background: `linear-gradient(90deg, ${designTokens.blue}, ${designTokens.blueLight})`,
                  boxShadow: "0 0 12px rgba(59,130,246,0.5)",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: designTokens.dim,
                marginBottom: 26,
              }}
            >
              <span>Progress</span>
              <span style={{ color: designTokens.blueLight, fontWeight: 600 }}>
                88%
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                ["200+", "Clients"],
                ["500+", "Projects"],
                ["20+", "Years"],
                ["9", "Services"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 11,
                    background: designTokens.bgCard2,
                    border: `1px solid ${designTokens.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 18,
                      color: designTokens.text,
                    }}
                  >
                    {n}
                  </div>
                  <div style={{ fontSize: 11, color: designTokens.dim, marginTop: 2 }}>
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating pills */}
          <div
            style={{
              position: "absolute",
              top: isMobile ? 32 : 64,
              right: isMobile ? 12 : 0,
              padding: "10px 20px",
              borderRadius: 100,
              background: "rgba(59,130,246,0.12)",
              border: `1px solid ${designTokens.borderAcc}`,
              color: designTokens.blueLight,
              fontSize: 13,
              fontWeight: 700,
              animation: "floatB 4.5s ease-in-out infinite",
              whiteSpace: "nowrap",
              zIndex: 1,
            }}
          >
            ✦ Logo Design
          </div>
          <div
            style={{
              position: "absolute",
              bottom: isMobile ? 54 : 90,
              left: isMobile ? 12 : 0,
              padding: "10px 20px",
              borderRadius: 100,
              background: "rgba(129,140,248,0.1)",
              border: `1px solid rgba(129,140,248,0.28)`,
              color: "#a5b4fc",
              fontSize: 13,
              fontWeight: 700,
              animation: "floatC 5s ease-in-out infinite",
              whiteSpace: "nowrap",
              zIndex: 1,
            }}
          >
            🚀 SEO & Branding
          </div>
          <div
            style={{
              position: "absolute",
              top: "50%",
              right: isMobile ? 0 : -30,
              padding: "9px 18px",
              borderRadius: 100,
              background: "rgba(34,197,94,0.09)",
              border: `1px solid rgba(34,197,94,0.25)`,
              color: "#4ade80",
              fontSize: 12,
              fontWeight: 700,
              animation: "floatA 6s 1s ease-in-out infinite",
              whiteSpace: "nowrap",
              zIndex: 1,
            }}
          >
            ✓ Project Delivered
          </div>
        </div>
      </div>
    </section>
  );
};


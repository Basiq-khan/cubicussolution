import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export const Process: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  const steps = [
    [
      "01",
      "Discovery",
      "We start by understanding your goals, brand story, and target audience. The better we listen, the better we build.",
    ],
    [
      "02",
      "Strategy",
      "Once we've gathered insights, we map out a clear, focused plan — no fluff, just direction.",
    ],
    [
      "03",
      "Creation",
      "Our designers and developers get to work — sketching, coding, and crafting every pixel with purpose.",
    ],
    [
      "04",
      "Collaboration",
      "You're part of the process. We share progress, gather your feedback, and stay aligned from start to finish.",
    ],
    [
      "05",
      "Refine",
      "Great work takes polish. We revise, test, and fine-tune until everything is just right.",
    ],
    [
      "06",
      "Launch",
      "We go live with confidence. Everything is tested, optimized, and ready to impress from day one.",
    ],
  ];

  return (
    <section id="about" style={{ padding: isMobile ? "80px 20px" : "130px 48px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: isMobile ? 40 : 64 }}>
        <Chip>How We Work</Chip>
        <H2>
          Our Process, <GradientText>Your Vision</GradientText>
        </H2>
        <p
          style={{
            color: designTokens.muted,
            fontSize: 16,
            marginTop: 16,
            maxWidth: 420,
            margin: "16px auto 0",
          }}
        >
          From concept to launch — smooth, collaborative, and effective every
          time.
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {steps.map(([num, title, desc]) => (
          <div
            key={num}
            className="pcard"
            style={{
              padding: isMobile ? "28px 24px" : "36px 32px",
              borderRadius: 16,
              border: `1px solid ${designTokens.border}`,
              background: designTokens.bgCard,
              position: "relative",
              overflow: "hidden",
              cursor: "default",
            }}
          >
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: isMobile ? 64 : 88,
                fontWeight: 800,
                color: "rgba(59,130,246,0.05)",
                position: "absolute",
                top: -12,
                right: 14,
                lineHeight: 1,
                pointerEvents: "none",
              }}
            >
              {num}
            </div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: designTokens.blue,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              {num}
            </div>
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: designTokens.text,
                marginBottom: 12,
              }}
            >
              {title}
            </h3>
            <p
              style={{
                color: designTokens.muted,
                fontSize: 14,
                lineHeight: 1.72,
              }}
            >
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};


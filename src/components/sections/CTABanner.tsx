import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export const CTABanner: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isMini = useMediaQuery("(max-width: 480px)");

  return (
    <section style={{ padding: isMobile ? "0 20px 80px" : "0 48px 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            padding: isMobile ? "48px 24px" : "80px 100px",
            borderRadius: 24,
            background:
              "linear-gradient(135deg, #0c1f3e 0%, #152d58 50%, #0a1c3a 100%)",
            border: `1px solid ${designTokens.borderAcc}`,
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -140,
              left: "50%",
              transform: "translateX(-50%)",
              width: isMobile ? 400 : 700,
              height: isMobile ? 400 : 700,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 65%)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative" }}>
            <Chip>Ready to Start?</Chip>
            <H2 style={{ marginBottom: 20, marginTop: 8 }}>
              Your Trusted Digital Agency
              <br />
              <GradientText from="#93c5fd" to="#a5b4fc">
                Creative. Scalable. Results-Driven.
              </GradientText>
            </H2>
            <p
              style={{
                color: designTokens.muted,
                fontSize: 16,
                marginBottom: 32,
                maxWidth: 460,
                margin: "0 auto 32px",
              }}
            >
              Partner with Cubicus Solution and unlock exclusive deals on
              branding, web design, digital marketing, and more.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: isMini ? "column" : "row",
                gap: 16,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <a
                href="#contact"
                style={{
                  padding: "13px 36px",
                  borderRadius: 10,
                  background: designTokens.blue,
                  color: "#fff",
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: "'Syne', sans-serif",
                  boxShadow: "0 8px 32px rgba(59,130,246,0.4)",
                  transition: "all 0.2s",
                  width: isMini ? "100%" : "auto",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = designTokens.blueDark;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = designTokens.blue;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Get Started Now
              </a>
              <a
                href="tel:+13152391156"
                style={{
                  padding: "13px 36px",
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: designTokens.text,
                  textDecoration: "none",
                  fontSize: 15,
                  fontWeight: 500,
                  transition: "all 0.2s",
                  width: isMini ? "100%" : "auto",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                +1 315 239-1156
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


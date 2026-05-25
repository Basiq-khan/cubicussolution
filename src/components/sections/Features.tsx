import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export const Features: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 991px)");
  const isMini = useMediaQuery("(max-width: 480px)");

  return (
    <section id="why-us" style={{ padding: isMobile ? "0 20px 80px" : "0 48px 130px" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 48 : 80,
          alignItems: "center",
        }}
      >
        {/* Left */}
        <div>
          <Chip>Why Choose Us</Chip>
          <H2 style={{ marginBottom: 24 }}>
            Designs That Make <GradientText>a Difference</GradientText>
          </H2>
          <p
            style={{
              color: designTokens.muted,
              fontSize: 16,
              lineHeight: 1.78,
              marginBottom: 40,
            }}
          >
            Good design isn't just about how it looks — it's about how it works.
            At Cubicus Solution, we create digital experiences that are
            intuitive, sharp, and built for results. From branding to
            full-scale websites, we focus on design that connects and converts.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              [
                "✦",
                "Future-Ready Design",
                "Built with modern tools and long-term growth in mind.",
              ],
              [
                "◈",
                "Smart, Simple Strategy",
                "Clear paths and focused outcomes — no fluff, just results.",
              ],
              [
                "⬡",
                "Creative Collaboration",
                "Your vision drives everything we create, start to finish.",
              ],
            ].map(([icon, title, desc]) => (
              <div
                key={title}
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "18px 20px",
                  borderRadius: 12,
                  border: `1px solid ${designTokens.border}`,
                  background: designTokens.bgCard,
                  transition: "border-color 0.2s, background 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = designTokens.borderAcc;
                  e.currentTarget.style.background = designTokens.bgCard2;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = designTokens.border;
                  e.currentTarget.style.background = designTokens.bgCard;
                }}
              >
                <span
                  style={{
                    fontSize: 20,
                    color: designTokens.blue,
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  {icon}
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      color: designTokens.text,
                      marginBottom: 4,
                    }}
                  >
                    {title}
                  </div>
                  <div
                    style={{
                      color: designTokens.muted,
                      fontSize: 13,
                      lineHeight: 1.6,
                    }}
                  >
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – abstract visual */}
        <div
          style={{
            position: "relative",
            height: isMobile ? 380 : 460,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: isMobile ? 24 : 0,
          }}
        >
          <div
            style={{
              width: isMini ? 260 : 320,
              height: isMini ? 260 : 320,
              borderRadius: "50%",
              border: `1px solid ${designTokens.borderAcc}`,
              position: "absolute",
              opacity: 0.4,
            }}
          />
          <div
            style={{
              width: isMini ? 200 : 250,
              height: isMini ? 200 : 250,
              borderRadius: "50%",
              border: `1px solid ${designTokens.borderAcc}`,
              position: "absolute",
              opacity: 0.6,
            }}
          />
          <div
            style={{
              width: isMini ? 140 : 180,
              height: isMini ? 140 : 180,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)",
              position: "absolute",
            }}
          />
          {[
            { label: "Branding", top: isMini ? 5 : 20, left: "50%", ml: -50 },
            { label: "Design", top: "45%", left: isMini ? -5 : -10, mt: -16 },
            { label: "SEO", top: "45%", right: isMini ? -5 : -10, mt: -16 },
            { label: "Web Dev", bottom: isMini ? 5 : 20, left: "50%", ml: -50 },
          ].map(({ label, ...pos }) => (
            <div
              key={label}
              style={{
                position: "absolute",
                ...(Object.fromEntries(
                  Object.entries(pos).map(([k, v]) => [k, v])
                ) as any),
                padding: "10px 20px",
                borderRadius: 100,
                background: designTokens.bgCard2,
                border: `1px solid ${designTokens.borderAcc}`,
                color: designTokens.blueLight,
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
                zIndex: 2,
              }}
            >
              {label}
            </div>
          ))}
          {/* Center element */}
          <div
            style={{
              width: isMini ? 80 : 100,
              height: isMini ? 80 : 100,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${designTokens.blue}, #4f46e5)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: isMini ? 28 : 36,
              boxShadow: "0 0 50px rgba(59,130,246,0.4)",
              animation: "floatA 4s ease-in-out infinite",
              zIndex: 3,
            }}
          >
            ✦
          </div>
        </div>
      </div>
    </section>
  );
};


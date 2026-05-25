import { ArrowRight } from "lucide-react";
import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

export const Services: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  const services = [
    ["01", "Logo Design", "Bold, clear logos that tell your brand's story in a single glance — made to last."],
    ["02", "Website Development", "Websites that look great and work flawlessly, from layout to launch."],
    ["03", "E-Commerce", "Smooth, secure shopping experiences that convert visitors into loyal buyers."],
    ["04", "Web & Mobile Dev", "Scalable platforms for both web and mobile — fast, functional, future-proof."],
    ["05", "Illustration", "Custom artwork that adds clarity, emotion, and originality to your message."],
    ["06", "SEO", "Proven strategies that help your site climb the search rankings and stay there."],
    ["07", "Social Media Marketing", "Content that connects, grows, and influences your audience across platforms."],
    ["08", "Branding", "Identities people remember — from colors to copy, voice to visual language."],
    ["09", "Hosting", "Reliable, secure hosting with fast loading times, solid uptime, and real support."],
  ];

  return (
    <section id="services" style={{ padding: isMobile ? "0 0 80px" : "0 0 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: isMobile ? "0 20px" : "0 48px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "flex-end",
            gap: isMobile ? 24 : 0,
            marginBottom: isMobile ? 40 : 56,
          }}
        >
          <div>
            <Chip>Our Services</Chip>
            <H2>
              Here's what we
              <br />
              <GradientText>can do for you</GradientText>
            </H2>
          </div>
          <a
            href="#"
            style={{
              padding: "11px 26px",
              borderRadius: 9,
              border: `1px solid ${designTokens.border}`,
              color: designTokens.muted,
              textDecoration: "none",
              fontSize: 14,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = designTokens.blue;
              e.currentTarget.style.color = designTokens.text;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = designTokens.border;
              e.currentTarget.style.color = designTokens.muted;
            }}
          >
            View All Work <ArrowRight size={14} />
          </a>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 1,
            background: designTokens.border,
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          {services.map(([num, title, desc]) => (
            <div
              key={num}
              className="scard"
              style={{
                padding: isMobile ? "32px 24px" : "40px 32px",
                background: designTokens.bg,
                position: "relative",
                cursor: "pointer",
                transition: "background 0.25s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#06101e")}
              onMouseLeave={(e) => (e.currentTarget.style.background = designTokens.bg)}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: designTokens.blue,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {num}
              </div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 19,
                  fontWeight: 700,
                  color: designTokens.text,
                  marginBottom: 10,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  color: designTokens.dim,
                  fontSize: 14,
                  lineHeight: 1.65,
                  marginBottom: 24,
                }}
              >
                {desc}
              </p>
              <div
                style={{
                  position: "absolute",
                  bottom: isMobile ? 18 : 28,
                  right: isMobile ? 18 : 28,
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: `1px solid ${designTokens.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.25s",
                }}
              >
                <ArrowRight size={13} color={designTokens.dim} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


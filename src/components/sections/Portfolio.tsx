import { ArrowRight } from "lucide-react";
import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface PortfolioItem {
  label: string;
  tag: string;
  color: string;
}

export const Portfolio: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  const items: PortfolioItem[] = [
    { label: "WooCommerce Store", tag: "E-Commerce", color: "#3b82f6" },
    { label: "Landscaping Website", tag: "Web Design", color: "#6366f1" },
    { label: "Construction Software", tag: "Development", color: "#8b5cf6" },
    { label: "Production Set Site", tag: "Branding", color: "#ec4899" },
    { label: "Logo & Brand Identity", tag: "Logo Design", color: "#f59e0b" },
    { label: "Online Store Redesign", tag: "E-Commerce", color: "#10b981" },
  ];

  return (
    <section id="portfolio" style={{ padding: isMobile ? "0 20px 80px" : "0 48px 120px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: isMobile ? 40 : 56 }}>
          <Chip>Featured Work</Chip>
          <H2>
            Work We're <GradientText>Proud Of</GradientText>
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
            A glimpse at some of the projects we've brought to life.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 20,
            marginBottom: 40,
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                aspectRatio: "4/3",
                borderRadius: 16,
                border: `1px solid ${designTokens.border}`,
                background: designTokens.bgCard,
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.3s, border-color 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.borderColor = item.color + "60";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = designTokens.border;
              }}
            >
              {/* Gradient bg */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(ellipse at 30% 40%, ${item.color}18 0%, transparent 65%)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `linear-gradient(rgba(15,32,56,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(15,32,56,0.4) 1px, transparent 1px)`,
                  backgroundSize: "32px 32px",
                }}
              />
              <div style={{ position: "absolute", bottom: 24, left: 24, right: 24 }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "5px 12px",
                    borderRadius: 6,
                    background: item.color + "22",
                    border: `1px solid ${item.color}40`,
                    color: item.color,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  {item.tag}
                </div>
                <div
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: designTokens.text,
                  }}
                >
                  {item.label}
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  right: 20,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.06)",
                  border: `1px solid rgba(255,255,255,0.1)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowRight size={14} color={designTokens.muted} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <a
            href="#"
            style={{
              padding: "12px 30px",
              borderRadius: 9,
              border: `1px solid ${designTokens.borderAcc}`,
              color: designTokens.text,
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            View All Work <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};


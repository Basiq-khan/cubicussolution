import { designTokens } from "../../constants/designTokens";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

type FooterColumn = [string, string[]];

export const Footer: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isMini = useMediaQuery("(max-width: 480px)");

  const cols: FooterColumn[] = [
    [
      "Information",
      [
        "About Company",
        "Privacy Policy",
        "Terms & Conditions",
        "Refund Policy",
        "Blog",
        "Contact",
      ],
    ],
    [
      "Services",
      [
        "Logo Design",
        "Website Design",
        "E-Commerce",
        "Mobile Apps",
        "SEO",
        "Social Media",
        "Branding",
        "Hosting",
      ],
    ],
    [
      "Contact",
      [
        "+1 315 239-1156",
        "(647) 797-0621",
        "info@cubicussolution.com",
        "Mon–Fri 8:00 AM – 5:00 PM",
      ],
    ],
  ];

  return (
    <footer
      style={{
        borderTop: `1px solid ${designTokens.border}`,
        padding: isMobile ? "48px 20px 24px" : "64px 48px 28px",
        background: "rgba(0,0,0,0.25)",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMini ? "1fr" : isMobile ? "1fr 1fr" : "2fr 1fr 1fr 1fr",
            gap: isMobile ? 32 : 48,
            marginBottom: 48,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                marginBottom: 18,
              }}
            >
              <GradientText>CUBICUS</GradientText>
              <span style={{ color: designTokens.dim, fontWeight: 400, fontSize: 13 }}>
                {" "}
                solution
              </span>
            </div>
            <p
              style={{
                color: designTokens.dim,
                fontSize: 14,
                lineHeight: 1.73,
                maxWidth: 250,
                marginBottom: 24,
              }}
            >
              US-based digital branding and marketing agency — full-service from
              brand creation to measurable growth.
            </p>
          </div>
          {cols.map(([heading, items]) => (
            <div key={heading}>
              <div
                style={{
                  color: designTokens.text,
                  fontSize: 14,
                  fontWeight: 800,
                  marginBottom: 20,
                  fontFamily: "'Syne', sans-serif",
                  letterSpacing: "0.04em",
                }}
              >
                {heading}
              </div>
              {items.map((item) => (
                <div
                  key={item}
                  style={{
                    color: designTokens.dim,
                    fontSize: 13,
                    marginBottom: 11,
                    lineHeight: 1.5,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div
          style={{
            borderTop: `1px solid ${designTokens.border}`,
            paddingTop: 24,
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: isMobile ? 16 : 0,
            textAlign: isMobile ? "center" : "left",
          }}
        >
          <div style={{ color: designTokens.dim, fontSize: 12 }}>
            © 2019–2026 Cubicus Solution. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 28, flexWrap: "wrap", justifyContent: "center" }}>
            {["Terms", "Privacy Policy", "Refund Policy"].map((l) => (
              <a
                key={l}
                href="#"
                style={{
                  color: designTokens.dim,
                  fontSize: 12,
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = designTokens.muted)}
                onMouseLeave={(e) => (e.currentTarget.style.color = designTokens.dim)}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};


import { Star } from "lucide-react";
import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface Review {
  name: string;
  date: string;
  text: string;
}

export const Testimonials: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");

  const reviews: Review[] = [
    {
      name: "Aden Clark",
      date: "Aug 2025",
      text: "Great experience! The team communicated smoothly, understood my vision perfectly, and built exactly the WooCommerce store I wanted. Highly recommend!",
    },
    {
      name: "Mark",
      date: "Oct 2025",
      text: "Cubicus Solution built my landscaping website exactly how I wanted. Professional, responsive, and easy to work with. Delivered on time with great attention to detail.",
    },
    {
      name: "Denise",
      date: "Jul 2025",
      text: "They built and completed my construction software perfectly. The team understood my needs and delivered exactly what I wanted — communication was smooth throughout.",
    },
    {
      name: "Jamal",
      date: "May 2025",
      text: "Totally patient with me every step of the way. Creative thinking and professional suggestions — I could not have done this without their help.",
    },
    {
      name: "Stacey",
      date: "Jul 2025",
      text: "Cubicus Solution delivered an impressive website — professional, modern, and built with real attention to detail. Excellent work from start to finish!",
    },
    {
      name: "Benjamin",
      date: "Sep 2024",
      text: "They built my website exactly how I imagined. Great communication, quick delivery, and flawless results. Highly recommended for any web project!",
    },
  ];

  return (
    <section id="testimonials" style={{ padding: isMobile ? "0 20px 80px" : "0 48px 130px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: isMobile ? 40 : 56 }}>
          <Chip>Testimonials</Chip>
          <H2>
            What Our Clients <GradientText>Are Saying</GradientText>
          </H2>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 20,
          }}
        >
          {reviews.map((r, i) => (
            <div
              key={i}
              style={{
                padding: "28px",
                borderRadius: 16,
                border: `1px solid ${designTokens.border}`,
                background: designTokens.bgCard,
                transition: "transform 0.3s, border-color 0.25s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = designTokens.borderAcc;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = designTokens.border;
              }}
            >
              <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={13} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
              <p
                style={{
                  color: designTokens.muted,
                  fontSize: 14,
                  lineHeight: 1.74,
                  marginBottom: 24,
                }}
              >
                "{r.text}"
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${designTokens.blue}, #4f46e5)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 14,
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: designTokens.text,
                      }}
                    >
                      {r.name}
                    </div>
                    <div style={{ fontSize: 11, color: designTokens.dim }}>
                      Verified Client
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: designTokens.dim }}>{r.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


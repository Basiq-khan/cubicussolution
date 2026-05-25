import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { designTokens } from "../../constants/designTokens";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface NavbarProps {
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  
  const isMobile = useMediaQuery("(max-width: 991px)");

  const navLinks = [
    { label: "Home", href: "#top" },
    { label: "About Us", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact Us", href: "#contact" }
  ];

  const services = [
    "Logo Design",
    "Website Development",
    "E-Commerce",
    "Mobile Apps",
    "Illustration",
    "SEO",
    "Social Media",
    "Branding",
    "Hosting",
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 68,
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "0 20px" : "0 48px",
          justifyContent: "space-between",
          background: scrolled || mobileMenuOpen ? "rgba(2,12,24,0.96)" : "transparent",
          backdropFilter: scrolled || mobileMenuOpen ? "blur(24px)" : "none",
          borderBottom: scrolled || mobileMenuOpen ? `1px solid ${designTokens.border}` : "none",
          transition: "all 0.35s ease",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            closeMobileMenu();
          }}
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 21,
            fontWeight: 800,
            cursor: "pointer",
          }}
        >
          <GradientText>CUBICUS</GradientText>
          <span style={{ color: designTokens.dim, fontWeight: 400, fontSize: 13 }}>
            {" "}
            solution
          </span>
        </div>

        {/* Desktop Links (Hidden on Mobile) */}
        {!isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  color: designTokens.muted,
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 500,
                  transition: "color 0.2s",
                  position: "relative",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = designTokens.text)}
                onMouseLeave={(e) => (e.currentTarget.style.color = designTokens.muted)}
              >
                {l.label}
              </a>
            ))}

            {/* Services dropdown */}
            <div
              style={{ position: "relative" }}
              onMouseEnter={() => setDesktopServicesOpen(true)}
              onMouseLeave={() => setDesktopServicesOpen(false)}
            >
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: designTokens.muted,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: 0,
                  fontFamily: "'Manrope', sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = designTokens.text)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = designTokens.muted)
                }
              >
                Services <ChevronDown size={13} style={{ transform: desktopServicesOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} />
              </button>
              {desktopServicesOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    marginTop: 12,
                    padding: "12px 0",
                    borderRadius: 12,
                    border: `1px solid ${designTokens.borderAcc}`,
                    background: "#07111f",
                    backdropFilter: "blur(24px)",
                    minWidth: 200,
                    boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                  }}
                >
                  {services.map((s) => (
                    <a
                      key={s}
                      href="#services"
                      style={{
                        display: "block",
                        padding: "9px 20px",
                        color: designTokens.muted,
                        textDecoration: "none",
                        fontSize: 14,
                        transition: "all 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = designTokens.text;
                        e.currentTarget.style.background = "rgba(59,130,246,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = designTokens.muted;
                        e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {s}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Desktop CTA (Hidden on Mobile) */}
        {!isMobile && (
          <a
            href="#contact"
            style={{
              padding: "9px 24px",
              borderRadius: 8,
              background: designTokens.blue,
              color: "#fff",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
              boxShadow: "0 4px 18px rgba(59,130,246,0.35)",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = designTokens.blueDark;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = designTokens.blue;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Get Started
          </a>
        )}

        {/* Mobile Hamburger Toggler (Visible only on Mobile) */}
        {isMobile && (
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              border: `1px solid ${designTokens.border}`,
              background: "rgba(59,130,246,0.04)",
              color: designTokens.text,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 8,
              borderRadius: 8,
              transition: "all 0.2s",
            }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobile && mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: 68,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(2,12,24,0.97)",
            backdropFilter: "blur(24px)",
            zIndex: 999,
            display: "flex",
            flexDirection: "column",
            padding: "32px 24px",
            gap: 24,
            overflowY: "auto",
            animation: "fadeUp 0.3s ease-out both",
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={closeMobileMenu}
              style={{
                color: designTokens.text,
                textDecoration: "none",
                fontSize: 18,
                fontWeight: 600,
                padding: "8px 0",
                borderBottom: `1px solid ${designTokens.border}`,
                fontFamily: "'Syne', sans-serif",
              }}
            >
              {l.label}
            </a>
          ))}

          {/* Services Accordion on Mobile */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              style={{
                background: "none",
                border: "none",
                color: designTokens.text,
                fontSize: 18,
                fontWeight: 600,
                fontFamily: "'Syne', sans-serif",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "between",
                width: "100%",
                padding: "8px 0",
                borderBottom: `1px solid ${designTokens.border}`,
                textAlign: "left",
              }}
            >
              <span style={{ flex: 1 }}>Services</span>
              <ChevronDown
                size={18}
                style={{
                  transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s",
                  color: designTokens.blueLight,
                }}
              />
            </button>

            {mobileServicesOpen && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  padding: "16px 8px 8px",
                  background: "rgba(59,130,246,0.02)",
                  borderRadius: 8,
                  marginTop: 8,
                }}
              >
                {services.map((s) => (
                  <a
                    key={s}
                    href="#services"
                    onClick={closeMobileMenu}
                    style={{
                      color: designTokens.muted,
                      textDecoration: "none",
                      fontSize: 14,
                      fontWeight: 500,
                      padding: "4px 0",
                    }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            onClick={closeMobileMenu}
            style={{
              padding: "14px",
              borderRadius: 10,
              background: `linear-gradient(135deg, ${designTokens.blue}, ${designTokens.blueDark})`,
              color: "#fff",
              textDecoration: "none",
              fontSize: 16,
              fontWeight: 700,
              textAlign: "center",
              fontFamily: "'Syne', sans-serif",
              boxShadow: "0 8px 30px rgba(59,130,246,0.35)",
              marginTop: 16,
            }}
          >
            Get Started
          </a>
        </div>
      )}
    </>
  );
};

import { useState } from "react";
import type { ChangeEvent } from "react";
import { designTokens } from "../../constants/designTokens";
import { Chip } from "../ui/Chip";
import { H2 } from "../ui/H2";
import { GradientText } from "../ui/GradientText";
import { useMediaQuery } from "../../hooks/useMediaQuery";

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const Contact: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 991px)");

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const inputStyle = (): React.CSSProperties => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: 9,
    border: `1px solid ${designTokens.border}`,
    background: "rgba(59,130,246,0.04)",
    color: designTokens.text,
    fontSize: 15,
    outline: "none",
    fontFamily: "'Manrope', sans-serif",
    transition: "border-color 0.2s, box-shadow 0.2s",
  });

  return (
    <section id="contact" style={{ padding: isMobile ? "0 20px 80px" : "0 48px 130px" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? 48 : 80,
          alignItems: "start",
        }}
      >
        {/* Left */}
        <div>
          <Chip>Contact Us</Chip>
          <H2 style={{ marginBottom: 22 }}>
            Your Vision,
            <br />
            <GradientText>Our Expertise</GradientText>
          </H2>
          <p
            style={{
              color: designTokens.muted,
              fontSize: 16,
              lineHeight: 1.78,
              marginBottom: 40,
            }}
          >
            Open conversations, quick responses, and a deep understanding of
            your goals. No matter the project size — we're here to make it
            happen beautifully.
          </p>
          {[
            ["📞", "U.S.A", "+1 315 239-1156", "tel:+13152391156"],
            ["📞", "Canada", "(647) 797-0621", "tel:+16477970621"],
            ["✉️", "Email", "info@cubicussolution.com", "mailto:info@cubicussolution.com"],
            ["📍", "NY Office", "17810 Wexfort Ter, Jamaica, NY", null],
            ["📍", "Canada Office", "51 Wolseley St, Toronto, ON", null],
          ].map(([icon, label, value, href]) => (
            <div
              key={label}
              style={{
                display: "flex",
                gap: 16,
                marginBottom: 22,
                alignItems: "flex-start",
              }}
            >
              <div style={{ fontSize: 18, marginTop: 1 }}>{icon}</div>
              <div>
                <div
                  style={{
                    color: designTokens.dim,
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: 4,
                  }}
                >
                  {label}
                </div>
                {href ? (
                  <a
                    href={href}
                    style={{
                      color: designTokens.text,
                      fontSize: 15,
                      textDecoration: "none",
                    }}
                  >
                    {value}
                  </a>
                ) : (
                  <div style={{ color: designTokens.muted, fontSize: 14 }}>
                    {value}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div
          style={{
            padding: isMobile ? "28px 20px" : "44px",
            borderRadius: 20,
            border: `1px solid ${designTokens.border}`,
            background: designTokens.bgCard,
          }}
        >
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✓</div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 22,
                  fontWeight: 700,
                  color: designTokens.text,
                  marginBottom: 10,
                }}
              >
                Message Sent!
              </div>
              <div style={{ color: designTokens.muted, fontSize: 15 }}>
                We'll get back to you within 24 hours.
              </div>
            </div>
          ) : (
            <>
              {[
                ["name", "text", "Full Name"],
                ["email", "email", "Email Address"],
                ["phone", "tel", "Phone Number"],
              ].map(([key, type, placeholder]) => (
                <div key={key} style={{ marginBottom: 18 }}>
                  <label
                    style={{
                      display: "block",
                      color: designTokens.muted,
                      fontSize: 11,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 8,
                    }}
                  >
                    {placeholder}
                  </label>
                  <input
                    type={type}
                    value={form[key as keyof FormState]}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      set(key as keyof FormState, e.target.value)
                    }
                    placeholder={`Your ${key}`}
                    style={inputStyle()}
                    onFocus={(e) => {
                      e.target.style.borderColor = designTokens.blue;
                      e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.12)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = designTokens.border;
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              ))}
              <div style={{ marginBottom: 28 }}>
                <label
                  style={{
                    display: "block",
                    color: designTokens.muted,
                    fontSize: 11,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: 8,
                  }}
                >
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                    set("message", e.target.value)
                  }
                  rows={4}
                  placeholder="Tell us about your project..."
                  style={{ ...inputStyle(), resize: "vertical" }}
                  onFocus={(e) => {
                    e.target.style.borderColor = designTokens.blue;
                    e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = designTokens.border;
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              <button
                onClick={() => setSent(true)}
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: 11,
                  background: `linear-gradient(135deg, ${designTokens.blue}, ${designTokens.blueDark})`,
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 800,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Syne', sans-serif",
                  letterSpacing: "0.03em",
                  boxShadow: "0 8px 28px rgba(59,130,246,0.32)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 12px 36px rgba(59,130,246,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 28px rgba(59,130,246,0.32)";
                }}
              >
                Send Message →
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
};


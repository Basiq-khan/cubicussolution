import { designTokens } from "../../constants/designTokens";

export const Ticker: React.FC = () => {
  const items = [
    "Agency",
    "Studio",
    "Typography",
    "Strategy",
    "Development",
    "Digital Solution",
    "Branding",
    "Design",
    "Interaction",
    "Creative",
  ];
  const doubled = [...items, ...items];

  return (
    <div
      style={{
        borderTop: `1px solid ${designTokens.border}`,
        borderBottom: `1px solid ${designTokens.border}`,
        padding: "18px 0",
        overflow: "hidden",
        background: "rgba(59,130,246,0.025)",
      }}
    >
      <div
        style={{
          display: "flex",
          animation: "ticker 28s linear infinite",
          width: "max-content",
        }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              marginRight: 36,
              fontFamily: "'Syne', sans-serif",
              fontSize: 12,
              fontWeight: 700,
              color: designTokens.dim,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {item}{" "}
            <span
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: designTokens.blue,
                display: "inline-block",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

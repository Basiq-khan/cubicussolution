import type { ReactNode, CSSProperties } from "react";

interface H2Props {
  children: ReactNode;
  style?: CSSProperties;
}

export const H2 = ({ children, style = {} }: H2Props) => (
  <h2
    style={{
      fontFamily: "'Syne', sans-serif",
      fontSize: "clamp(32px, 4.5vw, 54px)",
      fontWeight: 800,
      letterSpacing: "-0.025em",
      lineHeight: 1.1,
      ...style,
    }}
  >
    {children}
  </h2>
);

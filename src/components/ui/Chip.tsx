import type { ReactNode } from "react";
import { designTokens } from "../../constants/designTokens";

interface ChipProps {
  children: ReactNode;
}

export const Chip = ({ children }: ChipProps) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "6px 18px",
      borderRadius: 100,
      border: `1px solid ${designTokens.borderAcc}`,
      background: "rgba(59,130,246,0.07)",
      color: designTokens.blueLight,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      marginBottom: 20,
    }}
  >
    <span
      style={{
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: designTokens.blue,
        display: "inline-block",
      }}
    />
    {children}
  </div>
);

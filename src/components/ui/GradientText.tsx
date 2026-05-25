import type { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  from?: string;
  to?: string;
}

export const GradientText = ({
  children,
  from = "#93c5fd",
  to = "#6366f1",
}: GradientTextProps) => (
  <span
    style={{
      background: `linear-gradient(120deg, ${from}, #3b82f6 55%, ${to})`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    }}
  >
    {children}
  </span>
);

import { useEffect } from "react";
import { designTokens } from "../constants/designTokens";
import { useScrolled } from "../hooks/useScrolled";
import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { Ticker } from "./sections/Ticker";
import { Process } from "./sections/Process";
import { Features } from "./sections/Features";
import { Services } from "./sections/Services";
import { Stats } from "./sections/Stats";
import { Portfolio } from "./sections/Portfolio";
import { Testimonials } from "./sections/Testimonials";
import { CTABanner } from "./sections/CTABanner";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import "../styles/globals.css";

export const CubicusHomePage: React.FC = () => {
  const scrolled = useScrolled(30);

  useEffect(() => {
    // Inject Google Fonts
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Manrope:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Manrope', sans-serif",
        background: designTokens.bg,
        color: designTokens.text,
        overflowX: "hidden",
      }}
    >
      <Navbar scrolled={scrolled} />
      <Hero />
      <Ticker />
      <Process />
      <Features />
      <Services />
      <Stats />
      <Portfolio />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  );
};

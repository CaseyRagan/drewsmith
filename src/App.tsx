import { useRef } from "react";
import BackgroundBlobs from "./components/BackgroundBlobs";
import Navbar from "./components/Navbar";
import ScrollCards from "./components/ScrollCards";
import ScrollIndicator from "./components/ScrollIndicator";
import SectionBanner from "./components/SectionBanner";
import SectionHero from "./components/SectionHero";
import SectionMarketplace from "./components/SectionMarketplace";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      style={{ background: "#F2F2F0", position: "relative" }}
    >
      <BackgroundBlobs />
      <Navbar />
      <ScrollIndicator />
      <ScrollCards containerRef={containerRef} />
      <SectionHero />
      <SectionMarketplace />
      <SectionBanner />
    </div>
  );
}

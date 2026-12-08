import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { MacbookSection } from "@/components/MacbookSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { HarnessSection } from "@/components/HarnessSection";
import { MultiTerminalSection } from "@/components/MultiTerminalSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { DownloadSection } from "@/components/DownloadSection";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <MacbookSection />
        <CapabilitiesSection />
        <HarnessSection />
        <MultiTerminalSection />
        <WorkflowSection />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
}

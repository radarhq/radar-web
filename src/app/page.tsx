import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PipelineSection } from "@/components/PipelineSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { DownloadSection } from "@/components/DownloadSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <PipelineSection />
        <CapabilitiesSection />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
}

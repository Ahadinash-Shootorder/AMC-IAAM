import TopBar from "@/components/sections/TopBar";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import FeaturedAssemblies from "@/components/sections/FeaturedAssemblies";
import UpcomingAssemblies from "@/components/sections/UpcomingAssemblies";
import ScientificTracks from "@/components/sections/ScientificTracks";
import Newsletter from "@/components/sections/Newsletter";
import Partnerships from "@/components/sections/Partnerships";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50">
        <TopBar />
        <Navbar />
      </header>

      {/* Hero */}
      <Hero />

      {/* Stats Bar */}
      <StatsBar />

      {/* Main Sections */}
      <div className="flex flex-col gap-[120px] py-[120px]">
        {/* <FeaturedAssemblies />
        <UpcomingAssemblies />
        <ScientificTracks />
        <Newsletter />
        <Partnerships /> */}
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}

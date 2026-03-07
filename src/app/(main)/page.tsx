import fs from "fs";
import path from "path";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import FeaturedAssemblies from "@/components/sections/FeaturedAssemblies";
import UpcomingAssemblies from "@/components/sections/UpcomingAssemblies";
import ScientificTracks from "@/components/sections/ScientificTracks";
import Newsletter from "@/components/sections/Newsletter";
import Partnerships from "@/components/sections/Partnerships";

function getHomeData() {
  const dataDir = path.join(process.cwd(), "data");

  const readJson = (file: string) => {
    try {
      const filePath = path.join(dataDir, file);
      if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, "utf-8"));
      }
    } catch (e) {
      console.error(`Error reading ${file}:`, e);
    }
    return null;
  };

  return {
    sections: readJson("sections.json") || [],
  };
}

export default async function Home() {
  const { sections } = getHomeData();

  const heroData = sections.find((s: any) => s.sectionType === "HERO")?.content || {};
  const statsBarData = sections.find((s: any) => s.sectionType === "STATS_BAR")?.content || {};
  const featuredData = sections.find((s: any) => s.sectionType === "FEATURED_ASSEMBLIES")?.content || {};
  const upcomingData = sections.find((s: any) => s.sectionType === "UPCOMING_ASSEMBLIES")?.content || {};
  const tracksData = sections.find((s: any) => s.sectionType === "SCIENTIFIC_TRACKS")?.content || {};
  const newsletterData = sections.find((s: any) => s.sectionType === "NEWSLETTER")?.content || {};
  const partnershipsData = sections.find((s: any) => s.sectionType === "PARTNERSHIPS")?.content || {};

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero */}
      <Hero
        subtitle={heroData.subtitle}
        title={heroData.title}
        tagline={heroData.tagline}
        description={heroData.description}
        backgroundImage={heroData.backgroundImage}
        ctaButtons={heroData.ctaButtons}
        bottomStats={heroData.bottomStats}
      />

      {/* Stats Bar */}
      <StatsBar stats={statsBarData.stats} />

      {/* Main Sections */}
      <div className="flex flex-col gap-[60px] lg:gap-[120px] py-[60px] lg:py-[120px]">
        <FeaturedAssemblies title={featuredData.title} assemblies={featuredData.assemblies} />
        <UpcomingAssemblies title={upcomingData.title} assemblies={upcomingData.assemblies} />
        <ScientificTracks title={tracksData.title} tracks={tracksData.tracks} />
        <Newsletter title={newsletterData.title} description={newsletterData.description} />
        <Partnerships 
          title={partnershipsData.title} 
          description={partnershipsData.description} 
          buttonText={partnershipsData.buttonText} 
          buttonUrl={partnershipsData.buttonUrl} 
          imageUrl={partnershipsData.imageUrl}
        />
      </div>
    </div>
  );
}

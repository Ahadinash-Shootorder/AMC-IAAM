import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import FeaturedAssemblies from "@/components/sections/FeaturedAssemblies";
import UpcomingAssemblies from "@/components/sections/UpcomingAssemblies";
import ScientificTracks from "@/components/sections/ScientificTracks";
import Newsletter from "@/components/sections/Newsletter";
import Partnerships from "@/components/sections/Partnerships";
import prisma from "@/lib/prisma";

export default async function Home() {
  const sections = await prisma.section.findMany({
    where: {
      page: { slug: 'home' }
    },
    orderBy: { order: 'asc' }
  });

  const getSectionContent = (type: string) => 
    (sections.find((s) => s.sectionType === type)?.content as any) || {};

  const heroData = getSectionContent("HERO");
  const statsBarData = getSectionContent("STATS_BAR");
  const featuredData = getSectionContent("FEATURED_ASSEMBLIES");
  const upcomingData = getSectionContent("UPCOMING_ASSEMBLIES");
  const tracksData = getSectionContent("SCIENTIFIC_TRACKS");
  const newsletterData = getSectionContent("NEWSLETTER");
  const partnershipsData = getSectionContent("PARTNERSHIPS");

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
        <Newsletter title={newsletterData.title} description={newsletterData.description} buttonText={newsletterData.buttonText} />
        <Partnerships 
          title={partnershipsData.title} 
          description={partnershipsData.description} 
          buttonText={partnershipsData.buttonText} 
          buttonUrl={partnershipsData.buttonUrl} 
          partners={partnershipsData.partners}
        />
      </div>
    </div>
  );
}

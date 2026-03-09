import React from "react";
import TopBar from "@/components/sections/TopBar";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import prisma from "@/lib/prisma";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch settings
  const dbSettings = await prisma.generalSettings.findMany();
  const settings = dbSettings.reduce((acc, curr) => {
    try {
      // Check if value is a JSON string (for footerLinks array)
      if (curr.value.startsWith('[') || curr.value.startsWith('{')) {
        acc[curr.key] = JSON.parse(curr.value);
      } else {
        acc[curr.key] = curr.value;
      }
    } catch {
      acc[curr.key] = curr.value;
    }
    return acc;
  }, {} as Record<string, any>);

  // Fetch menu
  const menu = await prisma.menu.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });

  // Fetch topbar section
  const sections = await prisma.section.findMany({
    where: {
      page: { slug: "home" },
      sectionType: "TOPBAR",
    },
  });

  const topBarData = (sections[0]?.content as any) || {};

  return (
    <div className="flex flex-col min-h-screen w-full">
      <header className="sticky top-0 z-50">
        <TopBar leftText={topBarData.leftText} rightText={topBarData.rightText} />
        <Navbar 
          links={menu} 
          logoUrl={settings?.logoUrl} 
          ctaText={settings?.submitAbstractText}
          ctaUrl={settings?.submitAbstractUrl}
        />
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <Footer
        orgName={settings?.siteTitle}
        copyright={settings?.copyright}
        links={settings?.footerLinks}
        socialLinks={settings?.socialLinks}
        location={settings?.location}
        accreditation={settings?.accreditation}
        accreditationFile={settings?.accreditationFile}
      />
    </div>
  );
}

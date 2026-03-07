import React from "react";
import fs from "fs";
import path from "path";
import TopBar from "@/components/sections/TopBar";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

function getGlobalData() {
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
    settings: readJson("settings.json"),
    menu: readJson("menu.json"),
    sections: readJson("sections.json") || [],
  };
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings, menu, sections } = getGlobalData();

  const topBarData = sections.find((s: any) => s.sectionType === "TOPBAR")?.content || {};

  return (
    <div className="flex flex-col min-h-screen w-full">
      <header className="sticky top-0 z-50">
        <TopBar leftText={topBarData.leftText} rightText={topBarData.rightText} />
        <Navbar links={menu} logoUrl={settings?.logoUrl} />
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <Footer
        orgName={settings?.siteTitle}
        copyright={settings?.copyright}
        links={settings?.footerLinks}
        location={settings?.location}
        accreditation={settings?.accreditation}
        accreditationFile={settings?.accreditationFile}
      />
    </div>
  );
}

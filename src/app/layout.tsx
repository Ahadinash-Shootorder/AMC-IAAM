import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import "./globals.css";

interface Settings {
  siteTitle: string;
  siteDescription: string;
  metaTitle?: string;
  metaDescription?: string;
  ogTitle?: string;
  ogDescription?: string;
  faviconUrl?: string;
  logoUrl?: string;
}

export async function generateMetadata(): Promise<Metadata> {
  const settingsPath = path.join(process.cwd(), "data", "settings.json");
  let settings: Settings = {
    siteTitle: "Advanced Materials Congress | IAAM",
    siteDescription: "The official scientific assembly platform of IAAM — advancing materials for a sustainable and intelligent future.",
  };

  try {
    if (fs.existsSync(settingsPath)) {
      settings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
    }
  } catch (e) {
    console.error("Error reading settings for metadata:", e);
  }

  return {
    title: settings.metaTitle || settings.siteTitle,
    description: settings.metaDescription || settings.siteDescription,
    icons: {
      icon: settings.faviconUrl || "/favicon.ico",
      shortcut: settings.faviconUrl || "/favicon.ico",
      apple: settings.faviconUrl || "/favicon.ico",
    },
    openGraph: {
      title: settings.ogTitle || settings.siteTitle,
      description: settings.ogDescription || settings.siteDescription,
      images: [settings.logoUrl || ""],
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

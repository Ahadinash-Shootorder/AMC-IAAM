import type { Metadata } from "next";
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

import prisma from "@/lib/prisma";

export async function generateMetadata(): Promise<Metadata> {
  const dbSettings = await prisma.generalSettings.findMany();
  const settings = dbSettings.reduce((acc, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {} as Record<string, any>);

  const siteTitle = settings.siteTitle || "Advanced Materials Congress | IAAM";
  const siteDesc = settings.siteDescription || "Official scientific assembly platform of IAAM";

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
    title: settings.metaTitle || siteTitle,
    description: settings.metaDescription || siteDesc,
    icons: {
      icon: settings.faviconUrl || "/favicon.ico",
      shortcut: settings.faviconUrl || "/favicon.ico",
      apple: settings.faviconUrl || "/favicon.ico",
    },
    openGraph: {
      title: settings.ogTitle || settings.metaTitle || siteTitle,
      description: settings.ogDescription || settings.metaDescription || siteDesc,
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

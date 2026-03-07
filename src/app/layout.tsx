import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settingsPath = path.join(process.cwd(), "data", "settings.json");
  let settings = {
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
    title: settings.siteTitle,
    description: settings.siteDescription,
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

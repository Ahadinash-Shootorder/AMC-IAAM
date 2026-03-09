"use client";
import { useState } from "react";
import Image from "next/image";

interface NavLink {
  label: string;
  url: string;
}

interface NavbarProps {
  links?: NavLink[];
  logoUrl?: string;
  ctaText?: string;
  ctaUrl?: string;
}

const defaultLinks: NavLink[] = [
  { label: "About", url: "#" },
  { label: "Assemblies", url: "#" },
  { label: "Scientific Tracks", url: "#" },
  { label: "Fellow & Awards", url: "#" },
  { label: "Publications", url: "#" },
  { label: "Contacts", url: "#" },
];

export default function Navbar({
  links = [],
  logoUrl,
  ctaText = "Submit Abstract",
  ctaUrl = "#",
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const logoSrc = logoUrl || "/Logo.svg";

  return (
    <nav className="bg-white shadow-[0_1px_11px_rgba(0,0,0,0.04)] border border-[#FBFBFB] px-4 sm:px-8 lg:px-[60px] py-4">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src={logoSrc}
            alt="IAAM Logo"
            width={109}
            height={41}
            className="h-10 w-auto"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="text-[#474555] text-base hover:text-[#193590] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Submit Abstract Button */}
        <div className="hidden lg:flex">
          <a
            href={ctaUrl}
            className="bg-[#193590] text-white text-lg px-3 py-[13px] rounded-[3px] hover:bg-[#1C3E9C] transition-colors whitespace-nowrap"
          >
            {ctaText}
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#474555] transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#474555] transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#474555] transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden mt-4 flex flex-col gap-4 pb-4 border-t border-gray-100 pt-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="text-[#474555] text-base hover:text-[#193590] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={ctaUrl}
            className="bg-[#193590] text-white text-base px-3 py-3 rounded-[3px] text-center hover:bg-[#1C3E9C] transition-colors"
          >
            {ctaText}
          </a>
        </div>
      )}
    </nav>
  );
}

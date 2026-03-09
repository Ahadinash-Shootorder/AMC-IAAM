"use client";
import LazyImage from "@/components/ui/LazyImage";

interface Partner {
  name: string;
  logo: string;
  url: string;
}

interface PartnershipsProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  partners?: Partner[];
}

export default function Partnerships({
  title,
  description,
  buttonText,
  buttonUrl,
  partners = [],
}: PartnershipsProps) {
  if (!partners || partners.length === 0) return null;

  return (
    <section className="w-full px-4 sm:px-8 lg:px-[60px] py-[60px] flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-[100px] max-w-[1440px] mx-auto">
      {/* Left Content */}
      <div className="flex-1 flex flex-col gap-[40px] lg:gap-[87px]">
        <div className="flex flex-col gap-[20px] lg:gap-[30px]">
          <h2
            className="text-[#474555] text-3xl sm:text-[40px] leading-tight sm:leading-[54px]"
            style={{ fontFamily: "'PT Sans', sans-serif" }}
          >
            {title}
          </h2>
          <p
            className="text-[#474555] text-base sm:text-[18px]"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {description}
          </p>
        </div>

        <div>
          <a
            href={buttonUrl || "#"}
            className="bg-[#193590] text-white text-base sm:text-[18px] px-6 py-3 rounded-[3px] hover:bg-[#1C3E9C] transition-colors inline-block"
            style={{ fontFamily: "'Helvetica', sans-serif" }}
          >
            {buttonText}
          </a>
        </div>
      </div>

      {/* Right Image Container */}
      <div className="w-full lg:w-[597px] h-[300px] sm:h-[395px] relative bg-[#FCFCFC] rounded-[7px] overflow-hidden shrink-0">
        <LazyImage
          src={partners[0]?.logo || "/IPIC.png"}
          alt={partners[0]?.name || title || "Partnerships"}
          fill
          className="object-cover rounded-[12px] bg-white"
        />
      </div>
    </section>
  );
}

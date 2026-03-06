import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ height: "537px" }}>
      {/* Background image */}
      <Image
        src="/HeroBanner.jpg"
        alt="Congress Assembly"
        fill
        className="object-cover"
        priority
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(270deg, rgba(153,153,153,0) 0%, rgba(211, 211, 211, 1) 55%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 px-4 sm:px-8 lg:px-[60px]">
        <div className="flex flex-col gap-[50px] pt-[60px] sm:pt-[90px] max-w-[730px]">
          <div className="flex flex-col gap-4">
            <p className="text-[#474555] text-base sm:text-[23px] uppercase tracking-wide">
              Official Scientific Assembly Series of IAAM
            </p>
            <h1
              className="text-[#193590] text-4xl sm:text-5xl lg:text-[56px] leading-tight"
              style={{ fontFamily: "'PT Sans', sans-serif" }}
            >
              Advanced Materials Congress
            </h1>
            <p className="text-[#474555] text-lg sm:text-2xl">
              Advancing Materials for a Sustainable and Intelligent Future
            </p>
            <p
              className="text-[#474555] text-sm sm:text-base max-w-[730px]"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
            >
              The Advanced Materials Congress serves as the official assembly
              platform of IAAM, convening global scientific leadership across
              interdisciplinary domains of materials research and innovation.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-5">
            <a
              href="#"
              className="bg-[#193590] text-white text-lg px-3 py-[13px] rounded-[3px] hover:bg-[#1C3E9C] transition-colors"
            >
              Submit Abstract
            </a>
            <a
              href="#"
              className="text-[#1C3E9C] text-lg px-3 py-[13px] rounded-[3px] border border-[#1C3E9C] hover:bg-[#f0f4ff] transition-colors shadow-[4px_4px_15px_rgba(0,0,0,0.20)]"
            >
              Upcoming Assemblies
            </a>
          </div>
        </div>

        {/* Stats bar at bottom */}
        <div className="absolute bottom-[15px] lg:bottom-[50px] left-4 sm:left-8 lg:left-[60px] flex items-center gap-4">
          <span className="text-[#474555] text-base sm:text-lg">
            Since 2011
          </span>
          <span className="w-px h-4 bg-[#474555]" />
          <span className="text-[#474555] text-base sm:text-lg">
            120+ Countries
          </span>
          <span className="w-px h-4 bg-[#474555]" />
          <span className="text-[#474555] text-base sm:text-lg">
            15000+ Delegates
          </span>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";

interface CtaButton {
  text: string;
  url: string;
  variant: "filled" | "outlined";
}

interface BottomStat {
  text: string;
}

interface HeroProps {
  subtitle?: string;
  title?: string;
  tagline?: string;
  description?: string;
  backgroundImage?: string;
  ctaButtons?: CtaButton[];
  bottomStats?: BottomStat[];
}

const defaultCtaButtons: CtaButton[] = [
  { text: "Submit Abstract", url: "#", variant: "filled" },
  { text: "Upcoming Assemblies", url: "#", variant: "outlined" },
];

const defaultBottomStats: BottomStat[] = [
  { text: "Since 2011" },
  { text: "120+ Countries" },
  { text: "15000+ Delegates" },
];

export default function Hero({
  subtitle = "Official Scientific Assembly Series of IAAM",
  title = "Advanced Materials Congress",
  tagline = "Advancing Materials for a Sustainable and Intelligent Future",
  description = "The Advanced Materials Congress serves as the official assembly platform of IAAM, convening global scientific leadership across interdisciplinary domains of materials research and innovation.",
  backgroundImage = "/HeroBanner.jpg",
  ctaButtons = defaultCtaButtons,
  bottomStats = defaultBottomStats,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden w-full min-h-[537px] lg:h-[537px] flex flex-col justify-between">
      {/* Background image */}
      <Image
        src={backgroundImage}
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
      <div className="relative z-10 w-full h-full px-4 sm:px-8 lg:px-[60px] flex-1 flex flex-col">
        <div className="flex flex-col gap-[30px] sm:gap-[50px] pt-[40px] sm:pt-[60px] lg:pt-[90px] max-w-[730px]">
          <div className="flex flex-col gap-3 sm:gap-4">
            <p className="text-[#474555] text-sm sm:text-base lg:text-[23px] uppercase tracking-wide">
              {subtitle}
            </p>
            <h1
              className="text-[#193590] text-3xl sm:text-4xl lg:text-[56px] leading-tight"
              style={{ fontFamily: "'PT Sans', sans-serif" }}
            >
              {title}
            </h1>
            <p className="text-[#474555] text-base sm:text-lg lg:text-2xl">
              {tagline}
            </p>
            <div
              className="text-[#474555] text-sm sm:text-base max-w-[730px]"
              style={{ fontFamily: "'Open Sans', sans-serif" }}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-5">
            {ctaButtons.map((btn, index) =>
              btn.variant === "filled" ? (
                <a
                  key={index}
                  href={btn.url}
                  className="bg-[#193590] text-white text-sm sm:text-lg px-4 sm:px-3 py-3 sm:py-[13px] rounded-[3px] hover:bg-[#1C3E9C] transition-colors text-center"
                >
                  {btn.text}
                </a>
              ) : (
                <a
                  key={index}
                  href={btn.url}
                  className="text-[#1C3E9C] text-sm sm:text-lg px-4 sm:px-3 py-3 sm:py-[13px] rounded-[3px] border border-[#1C3E9C] hover:bg-[#f0f4ff] transition-colors shadow-[4px_4px_15px_rgba(0,0,0,0.20)] text-center bg-white sm:bg-transparent"
                >
                  {btn.text}
                </a>
              )
            )}
          </div>
        </div>

        {/* Stats bar at bottom */}
        <div className="mt-8 lg:absolute lg:bottom-[50px] lg:left-[60px] flex flex-wrap items-center gap-y-2 gap-x-4 mb-4 lg:mb-0">
          {bottomStats.map((stat, index) => (
            <span key={index} className="flex items-center gap-4">
              <span className="text-[#474555] text-sm sm:text-base lg:text-lg whitespace-nowrap">
                {stat.text}
              </span>
              {index < bottomStats.length - 1 && (
                <span className="hidden sm:block w-px h-4 bg-[#474555]" />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

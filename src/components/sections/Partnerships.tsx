import Image from "next/image";

interface Props {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  imageUrl?: string;
}

export default function Partnerships({
  title = "Institutional Partnerships and Industry Collaborations",
  description = "Receive official updated on upcoming assemblies, Scientific programs and Global initiatives",
  buttonText = "Become a Partner",
  buttonUrl = "#",
  imageUrl = "/IPIC.png"
}: Props) {
  return (
    <section className="flex flex-col lg:flex-row items-start gap-[60px] lg:gap-[101px] px-4 sm:px-8 lg:px-[60px]">
      {/* Left Text */}
      <div className="flex flex-col gap-[40px] lg:gap-[87px] flex-1 max-w-[622px]">
        <div className="flex flex-col gap-[30px]">
          <h2
            className="text-[#474555] text-3xl sm:text-4xl leading-[1.35]"
            style={{ fontFamily: "'PT Sans', sans-serif", maxWidth: "483px" }}
          >
            {title}
          </h2>
          <p
            className="text-[#474555] text-base sm:text-lg whitespace-pre-line"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {description}
          </p>
        </div>
        <a
          href={buttonUrl}
          className="self-start bg-[#193590] text-white text-lg px-3 py-[13px] rounded-[3px] hover:bg-[#1C3E9C] transition-colors"
        >
          {buttonText}
        </a>
      </div>

      {/* Right Image */}
      <div className="relative w-full lg:w-[597px] h-[300px] sm:h-[395px] bg-[#FCFCFC] rounded-[7px] overflow-hidden flex-shrink-0">
        <Image
          src={imageUrl}
          alt="Institutional Partnership"
          fill
          className="object-cover rounded-[7px]"
        />
      </div>
    </section>
  );
}

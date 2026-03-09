import Image from "next/image";

const tracks = [
  {
    name: "Energy Materials",
    icon: "Energy.svg",
  },
  {
    name: "AI & Smart Materials",
    icon: "shield_17027324 1.svg",
  },
  {
    name: "Nanotechnology",
    icon: "Frame 191 (1).svg",
  },
  {
    name: "Biomaterials",
    icon: "Frame 191 (2).svg",
  },
  {
    name: "Sustainable Materials",
    icon: "Frame 191 (3).svg",
  },
  {
    name: "Advanced Manufacturing",
    icon: "technology_14551081 1.svg",
  },
  {
    name: "Quantum Materials",
    icon: "Energy.svg",
  },
  {
    name: "Carbon Capture",
    icon: "Frame 191 (4).svg",
  },
  {
    name: "Functional Composites",
    icon: "money_10457860 1.svg",
  },
];

interface Track {
  name: string;
  icon: string;
}

interface Props {
  title?: string;
  tracks?: Track[];
}

export default function ScientificTracks({
  title,
  tracks: trackItems = [],
}: Props) {
  if (!trackItems || trackItems.length === 0) return null;

  const getIconSrc = (icon: string) => {
    if (icon.startsWith('/') || icon.startsWith('http')) return icon;
    return `/${icon}`;
  };
  return (
    <section className="flex flex-col items-center gap-11 px-4 sm:px-8 lg:px-[60px]">
      <h2
        className="text-[#474555] text-3xl sm:text-4xl text-center"
        style={{ fontFamily: "'PT Sans', sans-serif" }}
      >
        {title}
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 w-full max-w-[1314px]">
        {trackItems.map((track) => (
          <div
            key={track.name}
            className="border border-[rgba(28,62,156,0.20)] rounded-[5px] px-2 sm:px-16 py-4 sm:py-6 flex flex-col items-center gap-2 sm:gap-8 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="w-[60px] h-[60px] sm:w-[107px] sm:h-[107px] bg-[#F9FBFF] rounded flex items-center justify-center">
              <Image
                src={getIconSrc(track.icon)}
                alt={track.name}
                width={32}
                height={32}
                className="object-contain sm:w-[56px] sm:h-[56px]"
                style={{ width: 'auto', height: 'auto' }}
              />
            </div>
            <p
              className="text-[#474555] text-[10px] sm:text-2xl text-center leading-tight"
              style={{ fontFamily: "'PT Sans', sans-serif" }}
            >
              {track.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

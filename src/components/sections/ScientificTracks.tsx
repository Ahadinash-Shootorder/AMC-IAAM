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

export default function ScientificTracks() {
  return (
    <section className="flex flex-col items-center gap-11 px-4 sm:px-8 lg:px-[60px]">
      <h2
        className="text-[#474555] text-3xl sm:text-4xl text-center"
        style={{ fontFamily: "'PT Sans', sans-serif" }}
      >
        Scientific Domains &amp; Research Tracks
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1314px]">
        {tracks.map((track) => (
          <div
            key={track.name}
            className="border border-[rgba(28,62,156,0.20)] rounded-[5px] px-16 py-6 flex flex-col items-center gap-8 hover:shadow-md transition-shadow cursor-pointer group"
          >
            <div className="w-[107px] h-[107px] bg-[#F9FBFF] rounded flex items-center justify-center">
              <Image
                src={`/${track.icon}`}
                alt={track.name}
                width={56}
                height={56}
                className="object-contain"
              />
            </div>
            <p
              className="text-[#474555] text-2xl text-center"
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

import CongressCard from "./CongressCard";

const featured = [
  {
    title: "European Advanced Material Congress",
    location: "Miami, USA",
    date: "18-21 November 2026",
    description:
      "Thematic congress focusing on emerging materials for energy and sustainability",
    extras: ["Includes Fellow Assembly", "Includes Medal Lectures"],
  },
  {
    title: "International Symposium on Smart Materials",
    location: "San Francisco, USA",
    date: "12-15 March 2027",
    description: "Exploring innovations in smart materials for various applications",
    extras: ["Workshops available", "Keynote speeches from industry leaders"],
  },
  {
    title: "Global Conference on Nanotechnology",
    location: "Tokyo, Japan",
    date: "5-8 August 2027",
    description:
      "Focusing on the latest advancements in nanomaterials and their applications",
    extras: ["Networking events", "Panel discussions with experts"],
  },
  {
    title: "World Summit on Renewable Energy Materials",
    location: "Berlin, Germany",
    date: "10-13 July 2027",
    description:
      "Dedicated to the role of materials in renewable energy technologies",
    extras: [
      "Exhibitions from leading companies",
      "Roundtable discussions",
    ],
  },
];

interface Assembly {
  title: string;
  location: string;
  date: string;
  description: string;
  extras: string[];
}

interface Props {
  title?: string;
  assemblies?: Assembly[];
}

export default function FeaturedAssemblies({
  title,
  assemblies = [],
}: Props) {
  if (!assemblies || assemblies.length === 0) return null;
  return (
    <section className="flex flex-col items-center gap-11 px-4 sm:px-8 lg:px-[60px]">
      <h2
        className="text-[#474555] text-3xl sm:text-4xl text-center"
        style={{ fontFamily: "'PT Sans', sans-serif" }}
      >
        {title}
      </h2>
      <div className="flex flex-wrap justify-center gap-4 w-full">
        {assemblies.map((item: any) => (
          <CongressCard 
            key={item.title} 
            {...item} 
            variant="featured" 
            imageUrl={item.imageUrl}
            detailsUrl={item.detailsUrl}
          />
        ))}
      </div>
    </section>
  );
}

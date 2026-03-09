import CongressCard from "./CongressCard";

const upcoming = [
  {
    title: "European Advanced Material Congress",
    location: "Miami, USA",
    date: "18-21 November 2026",
    description:
      "Thematic congress focusing on emerging materials for energy and sustainability",
    extras: [],
    deadline: "Abstract Deadline 31 December 2026",
  },
  {
    title: "Asian Materials Innovation Summit",
    location: "Singapore",
    date: "22-25 January 2027",
    description:
      "Exploring cutting-edge developments in Asian materials science and technology",
    extras: [],
    deadline: "Abstract Deadline 15 October 2026",
  },
  {
    title: "Nordic Congress on Functional Materials",
    location: "Stockholm, Sweden",
    date: "14-17 April 2027",
    description:
      "Bringing together Nordic and global researchers in functional and smart materials",
    extras: [],
    deadline: "Abstract Deadline 30 January 2027",
  },
  {
    title: "Pacific Rim Materials Congress",
    location: "Sydney, Australia",
    date: "7-10 June 2027",
    description:
      "Annual congress connecting researchers across the Pacific Rim in advanced materials",
    extras: [],
    deadline: "Abstract Deadline 28 February 2027",
  },
];

interface Assembly {
  title: string;
  location: string;
  date: string;
  description: string;
  extras: string[];
  deadline?: string;
}

interface Props {
  title?: string;
  assemblies?: Assembly[];
}

export default function UpcomingAssemblies({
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
            variant="upcoming" 
            imageUrl={item.imageUrl}
            detailsUrl={item.detailsUrl}
          />
        ))}
      </div>
    </section>
  );
}

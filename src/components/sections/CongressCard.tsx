import LazyImage from "@/components/ui/LazyImage";

interface CongressCardProps {
  title: string;
  location: string;
  date: string;
  description: string;
  extras: string[];
  variant?: "featured" | "upcoming";
  deadline?: string;
  imageUrl?: string;
  detailsUrl?: string;
}

export default function CongressCard({
  title,
  location,
  date,
  description,
  extras,
  variant = "featured",
  deadline,
  imageUrl,
  detailsUrl = "#",
}: CongressCardProps) {
  return (
    <div className="flex-1 min-w-[260px] max-w-[380px] border border-[rgba(28,62,156,0.20)] rounded p-[13px_13px_23px_13px] flex flex-col">
      {/* Image */}
      <div className="relative w-full h-[140px] rounded overflow-hidden">
        <LazyImage
          src={imageUrl || "/Frame_Image.png"}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-[19px] flex-1 pt-4">
        <h3
          className="text-[#474555] text-2xl"
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        >
          {title}
        </h3>

        <div className="flex flex-col gap-3">
          <p className="text-[#474555] text-base">{location}</p>
          <p className="text-[#474555] text-base">{date}</p>
        </div>

        <p
          className="text-[#474555] text-sm"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {description}
        </p>

        {variant === "featured" ? (
          <div
            className="flex flex-col gap-1"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {extras.map((extra, i) => (
              <p key={i} className="text-[#474555] text-[12.7px]">
                • {extra}
              </p>
            ))}
          </div>
        ) : (
          deadline && (
            <div className="mt-auto bg-[rgba(28,62,156,0.10)] rounded-[2px] px-2 py-1  flex items-center justify-center">
              <span
                className="text-[#474555] text-[13.3px]"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                {deadline}
              </span>
            </div>
          )
        )}
      </div>

      {/* Fixed bottom button */}
      <div className="mt-auto">
        <a
          href={detailsUrl}
          className="flex items-center gap-1 text-[#1C3E9C] text-lg hover:gap-2 transition-all mt-4"
        >
          {variant === "featured" ? "Assembly Details" : "View Details"}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 12H19M13 6L19 12L13 18"
              stroke="#1C3E9C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

interface StatItem {
  value: string;
  label: string;
}

interface StatsBarProps {
  stats?: StatItem[];
}

const defaultStats: StatItem[] = [
  { value: "15+", label: "Years" },
  { value: "150+", label: "Editions" },
  { value: "15000+", label: "Delegates" },
  { value: "120+", label: "Countries" },
  { value: "10000+", label: "Publications" },
];

export default function StatsBar({ stats = [] }: StatsBarProps) {
  if (!stats || stats.length === 0) return null;
  return (
    <div className="w-full bg-[#1C3E9C] px-4 sm:px-8 lg:px-[60px] py-5 lg:py-4 overflow-hidden">
      {/* Mobile / Tablet: Flex wrap centered */}
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-5 lg:hidden">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 min-w-[100px]">
            <span className="text-white text-2xl sm:text-[28px] font-bold font-pt-sans text-center">
              {stat.value}
            </span>
            <span className="text-white text-sm sm:text-base font-helvetica text-center">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Desktop: Horizontal row with dividers */}
      <div className="hidden lg:flex items-center justify-between">
        {stats.map((stat, index) => (
          <div key={stat.label} className="contents">
            <div className="flex flex-col items-center gap-[10px]">
              <span className="text-white text-[32px] font-bold font-pt-sans text-center">
                {stat.value}
              </span>
              <span className="text-white text-2xl font-helvetica text-center">
                {stat.label}
              </span>
            </div>
            {index < stats.length - 1 && (
              <div className="w-px h-[60px] bg-[#BABABA]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

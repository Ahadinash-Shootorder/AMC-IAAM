interface TopBarProps {
  leftText?: string;
  rightText?: string;
}

export default function TopBar({
  leftText = "International Association of Advanced Materials (IAAM)",
  rightText = "Observer Organization to UNEP",
}: TopBarProps) {
  return (
    <div className="hidden md:block bg-[#193590] px-4 sm:px-8 lg:px-[60px] py-[10px] flex flex-col md:flex-row justify-center md:justify-between items-center gap-2 md:gap-0 text-center md:text-left">
      <span className="text-white text-[10px] sm:text-xs md:text-sm uppercase font-helvetica tracking-wide">
        {leftText}
      </span>
      <span className="text-white text-[10px] sm:text-xs md:text-sm uppercase font-helvetica tracking-wide">
        {rightText}
      </span>
    </div>
  );
}


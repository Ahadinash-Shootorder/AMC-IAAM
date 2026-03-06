export default function TopBar() {
  return (
    <div className="hidden md:block bg-[#193590] px-4 sm:px-8 lg:px-[60px] py-[10px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 sm:gap-0">
      <span className="text-white text-xs sm:text-sm uppercase font-helvetica tracking-wide">
        International Association of Advanced Materials (IAAM)
      </span>
      <span className="text-white text-xs sm:text-sm uppercase font-helvetica tracking-wide">
        Observer Organization to UNEP
      </span>
    </div>
  );
}

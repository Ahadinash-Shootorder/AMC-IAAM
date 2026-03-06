const footerLinks = [
  "About IAAM",
  "Fellow Nomination",
  "Journals",
  "Articles of Association",
  "Conferences",
  "Net-Zero Charter",
];

export default function Footer() {
  return (
    <footer className="bg-[#193590] px-4 sm:px-8 lg:px-[60px] py-10 flex flex-col items-center gap-10 overflow-hidden">
      {/* Org Name */}
      <div className="flex flex-col items-center gap-4 w-full">
        <h3
          className="text-white text-2xl sm:text-4xl text-center"
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        >
          International Association of Advance Material
        </h3>
        <p
          className="text-[#E4E4E4] text-base sm:text-lg text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          Stockholm, Sweden
        </p>
      </div>

      <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" />

      {/* UNEP accreditation */}
      <div className="flex flex-col items-center gap-4">
        <p
          className="text-[#E4E4E4] text-base sm:text-lg text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          Observer Organization to UNEP
        </p>
        <p
          className="text-[#E4E4E4] text-base sm:text-lg text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          Accreditation File No. 1252/2024
        </p>
      </div>

      <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" />

      {/* Links */}
      <div className="w-full max-w-[1320px] flex flex-wrap justify-center sm:justify-between gap-4 sm:gap-6">
        {footerLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="text-white text-sm sm:text-base underline hover:text-[#E4E4E4] transition-colors text-center"
          >
            {link}
          </a>
        ))}
      </div>

      <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" />

      <p className="text-white text-sm sm:text-base text-center">
        Advance Material Congress Powered By IAAM
      </p>
    </footer>
  );
}

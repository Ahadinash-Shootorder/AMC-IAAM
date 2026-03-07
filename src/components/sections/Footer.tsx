interface FooterLink {
  label: string;
  url: string;
}

interface FooterProps {
  orgName?: string;
  location?: string;
  accreditation?: string;
  accreditationFile?: string;
  copyright?: string;
  links?: FooterLink[];
}

const defaultLinks: FooterLink[] = [
  { label: "About IAAM", url: "#" },
  { label: "Fellow Nomination", url: "#" },
  { label: "Journals", url: "#" },
  { label: "Articles of Association", url: "#" },
  { label: "Conferences", url: "#" },
  { label: "Net-Zero Charter", url: "#" },
];

export default function Footer({
  orgName = "International Association of Advance Material",
  location = "Stockholm, Sweden",
  accreditation = "Observer Organization to UNEP",
  accreditationFile = "Accreditation File No. 1252/2024",
  copyright = "Advance Material Congress Powered By IAAM",
  links = defaultLinks,
}: FooterProps) {
  return (
    <footer className="bg-[#193590] px-4 sm:px-8 lg:px-[60px] py-10 flex flex-col items-center gap-10 overflow-hidden">
      {/* Org Name */}
      <div className="flex flex-col items-center gap-4 w-full">
        <h3
          className="text-white text-2xl sm:text-4xl text-center"
          style={{ fontFamily: "'PT Sans', sans-serif" }}
        >
          {orgName}
        </h3>
        <p
          className="text-[#E4E4E4] text-base sm:text-lg text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {location}
        </p>
      </div>

      <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" />

      {/* UNEP accreditation */}
      <div className="flex flex-col items-center gap-4">
        <p
          className="text-[#E4E4E4] text-base sm:text-lg text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {accreditation}
        </p>
        <p
          className="text-[#E4E4E4] text-base sm:text-lg text-center"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {accreditationFile}
        </p>
      </div>

      <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" />

      {/* Links */}
      <div className="w-full max-w-[1320px] flex flex-wrap justify-center sm:justify-between gap-4 sm:gap-6">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            className="text-white text-sm sm:text-base underline hover:text-[#E4E4E4] transition-colors text-center"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" />

      <p className="text-white text-sm sm:text-base text-center">
        {copyright}
      </p>
    </footer>
  );
}

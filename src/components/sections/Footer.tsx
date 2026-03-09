interface FooterLink {
  label: string;
  url: string;
}

// interface SocialLink {
//   platform: string;
//   url: string;
// }

interface FooterProps {
  orgName?: string;
  location?: string;
  accreditation?: string;
  accreditationFile?: string;
  copyright?: string;
  links?: FooterLink[];
  // socialLinks?: SocialLink[];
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
  orgName,
  location,
  accreditation,
  accreditationFile,
  copyright,
  links = [],
  // socialLinks = [],
}: FooterProps) {
  if (!orgName) return null;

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

      {/* <div className="w-full max-w-[1320px] border-t border-[rgba(0,0,0,0.20)]" /> */}

      {/* Social Links */}
      {/* {socialLinks.length > 0 && (
        <div className="flex gap-6 items-center">
          {socialLinks.map((link, i) => {
            const platform = link.platform.toLowerCase();
            return (
              <a 
                key={i} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-white hover:opacity-80 transition-opacity"
                title={link.platform}
              >
                {platform === 'facebook' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                )}
                {platform === 'twitter' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                )}
                {platform === 'linkedin' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z"></path></svg>
                )}
                {platform === 'instagram' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                )}
                {platform === 'youtube' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                )}
                {platform === 'other' && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                )}
              </a>
            );
          })}
        </div>
      )} */}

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

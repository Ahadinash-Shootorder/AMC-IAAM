"use client";

interface SectionInfo {
    id: string;
    type: string;
    name: string;
    description: string;
    isActive: boolean;
}

const homeSections: SectionInfo[] = [
    {
        id: "hero",
        type: "HERO",
        name: "Hero Section",
        description: "Main banner with title, description, CTA buttons, and background image",
        isActive: true,
    },
    {
        id: "stats-bar",
        type: "STATS_BAR",
        name: "Stats Bar",
        description: "Blue bar showing key statistics (Years, Editions, Delegates, etc.)",
        isActive: true,
    },
    {
        id: "featured-assemblies",
        type: "FEATURED_ASSEMBLIES",
        name: "Featured Assemblies",
        description: "Cards highlighting the most important AI/Materials congresses",
        isActive: true,
    },
    {
        id: "upcoming-assemblies",
        type: "UPCOMING_ASSEMBLIES",
        name: "Upcoming Assemblies",
        description: "List of upcoming congresses sorted by date and location",
        isActive: true,
    },
    {
        id: "scientific-tracks",
        type: "SCIENTIFIC_TRACKS",
        name: "Scientific Tracks",
        description: "Grid of domains and research fields (Energy, Nano, Bio)",
        isActive: true,
    },
    {
        id: "newsletter",
        type: "NEWSLETTER",
        name: "Newsletter",
        description: "Subscription CTA for IAAM updates",
        isActive: true,
    },
    {
        id: "partnerships",
        type: "PARTNERSHIPS",
        name: "Partnerships",
        description: "Institutional partnerships section and join button",
        isActive: true,
    },
];

export default function HomePageSections() {
    return (
        <div>
            <div style={{ marginBottom: 24 }}>
                <h1
                    style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: "#193590",
                        margin: 0,
                        fontFamily: "'PT Sans', sans-serif",
                    }}
                >
                    Home Page Sections
                </h1>
                <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>
                    Manage the content sections of your home page
                </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {homeSections.map((section, index) => (
                    <div
                        key={section.id}
                        style={{
                            background: "#fff",
                            borderRadius: 8,
                            padding: "20px 24px",
                            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                            border: "1px solid #eee",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                            <span
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: "50%",
                                    background: "#f0f4ff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 14,
                                    fontWeight: 700,
                                    color: "#193590",
                                    flexShrink: 0,
                                }}
                            >
                                {index + 1}
                            </span>
                            <div>
                                <h3
                                    style={{
                                        fontSize: 16,
                                        fontWeight: 600,
                                        color: "#193590",
                                        margin: 0,
                                    }}
                                >
                                    {section.name}
                                </h3>
                                <p
                                    style={{
                                        fontSize: 13,
                                        color: "#888",
                                        margin: "4px 0 0",
                                    }}
                                >
                                    {section.description}
                                </p>
                            </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <span
                                style={{
                                    padding: "4px 10px",
                                    borderRadius: 12,
                                    fontSize: 12,
                                    fontWeight: 500,
                                    background: section.isActive ? "#f6ffed" : "#fff2f0",
                                    color: section.isActive ? "#52c41a" : "#cf1322",
                                }}
                            >
                                {section.isActive ? "Active" : "Inactive"}
                            </span>
                            <a
                                href={`/admin/pages/home/${section.id}`}
                                style={{
                                    padding: "8px 20px",
                                    background: "#193590",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: 4,
                                    fontSize: 13,
                                    fontWeight: 500,
                                    cursor: "pointer",
                                    textDecoration: "none",
                                }}
                            >
                                Edit Section
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

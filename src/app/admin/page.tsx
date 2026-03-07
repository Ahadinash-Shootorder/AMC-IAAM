export default function AdminDashboard() {
    return (
        <div>
            <h1
                style={{
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#193590",
                    marginBottom: 8,
                    fontFamily: "'PT Sans', sans-serif",
                }}
            >
                Dashboard
            </h1>
            <p style={{ color: "#888", fontSize: 15, marginBottom: 32 }}>
                Welcome to the AMC Admin Panel. Manage your website content from here.
            </p>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 20,
                }}
            >
                {[
                    {
                        title: "General Settings",
                        desc: "Logo, meta tags, copyright",
                        icon: "⚙️",
                        href: "/admin/general",
                    },
                    {
                        title: "Menu Management",
                        desc: "Navigation links",
                        icon: "📋",
                        href: "/admin/menu",
                    },
                    {
                        title: "Home Page",
                        desc: "Hero, Stats, Sections",
                        icon: "🏠",
                        href: "/admin/pages/home",
                    },
                ].map((card) => (
                    <a
                        key={card.href}
                        href={card.href}
                        style={{
                            background: "#fff",
                            borderRadius: 8,
                            padding: "24px 20px",
                            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                            textDecoration: "none",
                            border: "1px solid #eee",
                            transition: "box-shadow 0.15s, transform 0.15s",
                            display: "block",
                        }}
                    >
                        <span style={{ fontSize: 32 }}>{card.icon}</span>
                        <h3
                            style={{
                                fontSize: 18,
                                fontWeight: 600,
                                color: "#193590",
                                marginTop: 12,
                                marginBottom: 4,
                            }}
                        >
                            {card.title}
                        </h3>
                        <p style={{ fontSize: 13, color: "#888", margin: 0 }}>
                            {card.desc}
                        </p>
                    </a>
                ))}
            </div>
        </div>
    );
}

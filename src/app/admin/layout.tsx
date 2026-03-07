"use client";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import AuthProvider from "./providers";

const sidebarLinks = [
    { label: "Dashboard", href: "/admin", icon: "📊" },
    { label: "General Settings", href: "/admin/general", icon: "⚙️" },
    { label: "Top Bar Settings", href: "/admin/topbar", icon: "🌐" },
    { label: "Menu Management", href: "/admin/menu", icon: "📋" },
    { label: "Home Page", href: "/admin/pages/home", icon: "🏠" },
];

function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside
            style={{
                width: 260,
                height: "100vh",
                position: "sticky",
                top: 0,
                background: "#193590",
                padding: "24px 0",
                display: "flex",
                flexDirection: "column",
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                flexShrink: 0,
                overflowY: "auto",
            }}
        >
            <div
                style={{
                    padding: "0 20px 24px",
                    borderBottom: "1px solid rgba(255,255,255,0.15)",
                    marginBottom: 16,
                }}
            >
                <h2
                    style={{
                        color: "#fff",
                        fontSize: 22,
                        fontWeight: 700,
                        margin: 0,
                        fontFamily: "'PT Sans', sans-serif",
                    }}
                >
                    AMC Admin
                </h2>
                <p
                    style={{
                        color: "rgba(255,255,255,0.6)",
                        fontSize: 12,
                        marginTop: 4,
                    }}
                >
                    Content Management
                </p>
            </div>

            <nav style={{ flex: 1 }}>
                {sidebarLinks.map((link) => {
                    const isActive =
                        pathname === link.href ||
                        (link.href !== "/admin" && pathname.startsWith(link.href));
                    return (
                        <a
                            key={link.href}
                            href={link.href}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                padding: "12px 20px",
                                color: isActive ? "#fff" : "rgba(255,255,255,0.7)",
                                textDecoration: "none",
                                fontSize: 15,
                                fontWeight: isActive ? 600 : 400,
                                background: isActive ? "rgba(255,255,255,0.12)" : "transparent",
                                borderLeft: isActive
                                    ? "3px solid #fff"
                                    : "3px solid transparent",
                                transition: "all 0.15s",
                            }}
                        >
                            <span style={{ fontSize: 18 }}>{link.icon}</span>
                            {link.label}
                        </a>
                    );
                })}
            </nav>

            <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
                <button
                    onClick={() => signOut({ callbackUrl: "/admin/login" })}
                    style={{
                        width: "100%",
                        padding: "10px",
                        background: "rgba(255,255,255,0.1)",
                        color: "#fff",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: 4,
                        fontSize: 14,
                        cursor: "pointer",
                        transition: "background 0.15s",
                    }}
                >
                    🚪 Logout
                </button>
            </div>
        </aside>
    );
}

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Login page uses its own layout
    if (pathname === "/admin/login") {
        return <AuthProvider>{children}</AuthProvider>;
    }

    return (
        <AuthProvider>
            <div style={{ display: "flex", minHeight: "100vh", alignItems: "flex-start" }}>
                <AdminSidebar />
                <main
                    style={{
                        flex: 1,
                        background: "#f5f6fa",
                        padding: "32px",
                        minHeight: "100vh",
                        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    }}
                >
                    {children}
                </main>
            </div>
        </AuthProvider>
    );
}

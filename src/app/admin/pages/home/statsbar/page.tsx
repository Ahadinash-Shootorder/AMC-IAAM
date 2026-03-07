"use client";
import { useState, useEffect } from "react";

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    border: "1px solid #d9d9d9",
    borderRadius: 4,
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box" as const,
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#474555",
    marginBottom: 6,
};

interface StatItem {
    value: string;
    label: string;
}

export default function EditStatsBar() {
    const [stats, setStats] = useState<StatItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [saved, setSaved] = useState(false);
    const sectionId = 3; // From data/sections.json

    useEffect(() => {
        async function fetchSection() {
            try {
                const res = await fetch("/api/admin/sections");
                if (res.ok) {
                    const sections = await res.json();
                    const statsBar = sections.find((s: any) => s.sectionType === "STATS_BAR");
                    if (statsBar && statsBar.content.stats) {
                        setStats(statsBar.content.stats);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch StatsBar:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchSection();
    }, []);

    const handleSave = async () => {
        try {
            const res = await fetch("/api/admin/sections", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: sectionId, content: { stats } }),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (error) {
            console.error("Failed to save StatsBar:", error);
        }
    };

    const handleStatChange = (
        index: number,
        field: keyof StatItem,
        value: string
    ) => {
        setStats((prev) =>
            prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
        );
    };

    const addStat = () => {
        if (stats.length >= 6) return;
        setStats((prev) => [...prev, { value: "", label: "" }]);
    };

    const removeStat = (index: number) => {
        setStats((prev) => prev.filter((_, i) => i !== index));
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", padding: "100px" }}>
                <p style={{ color: "#193590", fontWeight: 600 }}>Loading Stats Bar...</p>
            </div>
        );
    }

    return (
        <div>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 24,
                }}
            >
                <div>
                    <a
                        href="/admin/pages/home"
                        style={{
                            fontSize: 13,
                            color: "#193590",
                            textDecoration: "none",
                            marginBottom: 4,
                            display: "inline-block",
                        }}
                    >
                        ← Back to Home Sections
                    </a>
                    <h1
                        style={{
                            fontSize: 26,
                            fontWeight: 700,
                            color: "#193590",
                            margin: 0,
                            fontFamily: "'PT Sans', sans-serif",
                        }}
                    >
                        Edit Stats Bar
                    </h1>
                </div>
                <button
                    onClick={handleSave}
                    style={{
                        padding: "10px 28px",
                        background: saved ? "#52c41a" : "#193590",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        fontSize: 15,
                        fontWeight: 600,
                        cursor: "pointer",
                    }}
                >
                    {saved ? "✓ Saved" : "Save Changes"}
                </button>
            </div>

            <div
                style={{
                    background: "#fff",
                    borderRadius: 8,
                    padding: 24,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    border: "1px solid #eee",
                    marginBottom: 20,
                }}
            >
                <h3
                    style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: "#193590",
                        marginBottom: 20,
                        paddingBottom: 12,
                        borderBottom: "1px solid #eee",
                    }}
                >
                    Statistics Items
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr auto",
                                gap: 12,
                                alignItems: "end",
                                padding: 16,
                                background: "#f9f9f9",
                                borderRadius: 4,
                            }}
                        >
                            <div>
                                <label style={labelStyle}>Value</label>
                                <input
                                    style={inputStyle}
                                    value={stat.value}
                                    onChange={(e) =>
                                        handleStatChange(index, "value", e.target.value)
                                    }
                                    placeholder="e.g. 15+"
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Label</label>
                                <input
                                    style={inputStyle}
                                    value={stat.label}
                                    onChange={(e) =>
                                        handleStatChange(index, "label", e.target.value)
                                    }
                                    placeholder="e.g. Years"
                                />
                            </div>
                            <button
                                onClick={() => removeStat(index)}
                                style={{
                                    padding: "10px 14px",
                                    background: "#fff2f0",
                                    color: "#cf1322",
                                    border: "none",
                                    borderRadius: 4,
                                    cursor: "pointer",
                                    fontSize: 14,
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    ))}

                    <button
                        onClick={addStat}
                        style={{
                            padding: "10px 20px",
                            background: "#f0f4ff",
                            color: "#193590",
                            border: "1px dashed #193590",
                            borderRadius: 4,
                            cursor: "pointer",
                            fontSize: 13,
                            alignSelf: "flex-start",
                        }}
                    >
                        + Add Stat
                    </button>
                </div>
            </div>

            {/* Preview */}
            <div
                style={{
                    background: "#fff",
                    borderRadius: 8,
                    padding: 24,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    border: "1px solid #eee",
                }}
            >
                <h3
                    style={{
                        fontSize: 17,
                        fontWeight: 600,
                        color: "#193590",
                        marginBottom: 20,
                        paddingBottom: 12,
                        borderBottom: "1px solid #eee",
                    }}
                >
                    Preview
                </h3>
                <div
                    style={{
                        background: "#1C3E9C",
                        padding: "16px 30px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderRadius: 4,
                        flexWrap: "wrap",
                        gap: 20,
                    }}
                >
                    {stats.map((stat, index) => (
                        <div key={index} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 4,
                                }}
                            >
                                <span
                                    style={{
                                        color: "#fff",
                                        fontSize: 24,
                                        fontWeight: 700,
                                        fontFamily: "'PT Sans', sans-serif",
                                    }}
                                >
                                    {stat.value || "—"}
                                </span>
                                <span
                                    style={{
                                        color: "#fff",
                                        fontSize: 16,
                                    }}
                                >
                                    {stat.label || "—"}
                                </span>
                            </div>
                            {index < stats.length - 1 && (
                                <div
                                    style={{
                                        width: 1,
                                        height: 40,
                                        background: "#BABABA",
                                    }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

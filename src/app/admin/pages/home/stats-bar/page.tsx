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
    const [dynamicId, setDynamicId] = useState<number | null>(null);

    useEffect(() => {
        async function fetchSection() {
            try {
                const res = await fetch("/api/admin/sections");
                if (res.ok) {
                    const sections = await res.json();
                    const section = sections.find((s: any) => s.sectionType === "STATS_BAR");
                    if (section) {
                        setDynamicId(section.id);
                        setStats(section.content?.stats || []);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch section:", error);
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
                body: JSON.stringify({ id: dynamicId, content: { stats } }),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (error) {
            console.error("Failed to save section:", error);
        }
    };

    const addStat = () => {
        setStats([...stats, { value: "0", label: "New Stat" }]);
    };

    const deleteStat = (index: number) => {
        setStats(stats.filter((_, i) => i !== index));
    };

    const updateStat = (index: number, field: keyof StatItem, value: string) => {
        const updated = [...stats];
        updated[index] = { ...updated[index], [field]: value };
        setStats(updated);
    };

    const moveStat = (index: number, direction: "up" | "down") => {
        const updated = [...stats];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setStats(updated);
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                    <a href="/admin/pages/home" style={{ fontSize: 13, color: "#193590", textDecoration: "none" }}>← Back</a>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: "#193590", margin: "8px 0 0" }}>Edit Stats Bar</h1>
                </div>
                <button
                    onClick={handleSave}
                    style={{ padding: "10px 28px", background: saved ? "#52c41a" : "#193590", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                    {saved ? "✓ Saved" : "Save Changes"}
                </button>
            </div>

            <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 600, color: "#193590", margin: 0 }}>Statistics Items</h3>
                    <button onClick={addStat} style={{ padding: "6px 12px", background: "#f0f4ff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Add Stat</button>
                </div>
                
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {stats.map((stat, i) => (
                        <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, border: "1px solid #eee", borderRadius: 6 }}>
                            <div style={{ display: "flex", gap: 4 }}>
                                <button onClick={() => moveStat(i, "up")} disabled={i === 0} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                                <button onClick={() => moveStat(i, "down")} disabled={i === stats.length - 1} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === stats.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={labelStyle}>Value</label>
                                <input style={inputStyle} value={stat.value} onChange={(e) => updateStat(i, "value", e.target.value)} placeholder="e.g. 15000+" />
                            </div>
                            <div style={{ flex: 2 }}>
                                <label style={labelStyle}>Label</label>
                                <input style={inputStyle} value={stat.label} onChange={(e) => updateStat(i, "label", e.target.value)} placeholder="e.g. Delegates" />
                            </div>
                            <button onClick={() => deleteStat(i)} style={{ marginTop: 22, padding: "8px 12px", background: "#fff2f0", color: "#cf1322", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13 }}>✕</button>
                        </div>
                    ))}
                    {stats.length === 0 && <p style={{ textAlign: "center", color: "#888", padding: "20px" }}>No stats added yet.</p>}
                </div>
            </div>
        </div>
    );
}

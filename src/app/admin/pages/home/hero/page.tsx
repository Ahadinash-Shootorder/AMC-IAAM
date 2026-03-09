"use client";
import { useState, useEffect } from "react";
import ImageUpload from "@/components/admin/ImageUpload";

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

interface CtaButton {
    text: string;
    url: string;
    variant: "filled" | "outlined";
}

interface BottomStat {
    text: string;
}

export default function EditHero() {
    const [data, setData] = useState({
        subtitle: "",
        title: "",
        tagline: "",
        description: "",
        backgroundImage: "",
        ctaButtons: [] as CtaButton[],
        bottomStats: [] as BottomStat[],
    });
    const [loading, setLoading] = useState(true);
    const [saved, setSaved] = useState(false);
    const [dynamicId, setDynamicId] = useState<number | null>(null);

    useEffect(() => {
        async function fetchSection() {
            try {
                const res = await fetch("/api/admin/sections");
                if (res.ok) {
                    const sections = await res.json();
                    const section = sections.find((s: any) => s.sectionType === "HERO");
                    if (section) {
                        setDynamicId(section.id);
                        setData(section.content);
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
                body: JSON.stringify({ id: dynamicId, content: data }),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (error) {
            console.error("Failed to save section:", error);
        }
    };

    const addCta = () => {
        setData({ ...data, ctaButtons: [...data.ctaButtons, { text: "New Button", url: "#", variant: "outlined" }] });
    };

    const removeCta = (index: number) => {
        setData({ ...data, ctaButtons: data.ctaButtons.filter((_, i) => i !== index) });
    };

    const updateCta = (index: number, field: keyof CtaButton, value: string) => {
        const updated = [...data.ctaButtons];
        updated[index] = { ...updated[index], [field]: value } as CtaButton;
        setData({ ...data, ctaButtons: updated });
    };

    const moveCta = (index: number, direction: "up" | "down") => {
        const updated = [...data.ctaButtons];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setData({ ...data, ctaButtons: updated });
    };

    const addStat = () => {
        setData({ ...data, bottomStats: [...data.bottomStats, { text: "New Stat" }] });
    };

    const removeStat = (index: number) => {
        setData({ ...data, bottomStats: data.bottomStats.filter((_, i) => i !== index) });
    };

    const updateStat = (index: number, value: string) => {
        const updated = [...data.bottomStats];
        updated[index] = { text: value };
        setData({ ...data, bottomStats: updated });
    };

    const moveStat = (index: number, direction: "up" | "down") => {
        const updated = [...data.bottomStats];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setData({ ...data, bottomStats: updated });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                    <a href="/admin/pages/home" style={{ fontSize: 13, color: "#193590", textDecoration: "none" }}>← Back</a>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: "#193590", margin: "8px 0 0" }}>Edit Hero Section</h1>
                </div>
                <button
                    onClick={handleSave}
                    style={{ padding: "10px 28px", background: saved ? "#52c41a" : "#193590", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                    {saved ? "✓ Saved" : "Save Changes"}
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {/* Main Content */}
                    <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                        <h3 style={{ fontSize: 18, fontWeight: 600, color: "#193590", marginBottom: 20 }}>Text Content</h3>
                        <div style={{ marginBottom: 16 }}>
                            <label style={labelStyle}>Subtitle (Top Label)</label>
                            <input style={inputStyle} value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label style={labelStyle}>Title</label>
                            <input style={inputStyle} value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} />
                        </div>
                        <div style={{ marginBottom: 16 }}>
                            <label style={labelStyle}>Tagline</label>
                            <input style={inputStyle} value={data.tagline} onChange={(e) => setData({ ...data, tagline: e.target.value })} />
                        </div>
                        <div>
                            <label style={labelStyle}>Description (HTML supported)</label>
                            <textarea style={{ ...inputStyle, minHeight: 120 }} value={data.description} onChange={(e) => setData({ ...data, description: e.target.value })} />
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 600, color: "#193590", margin: 0 }}>Call to Action Buttons</h3>
                            <button onClick={addCta} style={{ padding: "6px 12px", background: "#f0f4ff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Add Button</button>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                            {data.ctaButtons.map((btn, i) => (
                                <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, border: "1px solid #eee", borderRadius: 6 }}>
                                    <div style={{ display: "flex", gap: 4 }}>
                                        <button onClick={() => moveCta(i, "up")} disabled={i === 0} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                                        <button onClick={() => moveCta(i, "down")} disabled={i === data.ctaButtons.length - 1} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === data.ctaButtons.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                                    </div>
                                    <input style={{ ...inputStyle, flex: 1 }} value={btn.text} onChange={(e) => updateCta(i, "text", e.target.value)} placeholder="Text" />
                                    <input style={{ ...inputStyle, flex: 1 }} value={btn.url} onChange={(e) => updateCta(i, "url", e.target.value)} placeholder="URL" />
                                    <select 
                                        style={{ ...inputStyle, width: 120 }} 
                                        value={btn.variant} 
                                        onChange={(e) => updateCta(i, "variant", e.target.value)}
                                    >
                                        <option value="filled">Filled</option>
                                        <option value="outlined">Outlined</option>
                                    </select>
                                    <button onClick={() => removeCta(i)} style={{ padding: "8px 12px", background: "#fff2f0", color: "#cf1322", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13 }}>✕</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    {/* Media */}
                    <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                        <ImageUpload
                            label="Background Image"
                            value={data.backgroundImage}
                            onUpload={(url: string) => setData({ ...data, backgroundImage: url })}
                            page="home"
                            section="hero"
                        />
                    </div>

                    {/* Bottom Stats */}
                    <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                            <h3 style={{ fontSize: 18, fontWeight: 600, color: "#193590", margin: 0 }}>Banner Stats</h3>
                            <button onClick={addStat} style={{ padding: "6px 12px", background: "#f0f4ff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+</button>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {data.bottomStats.map((stat, i) => (
                                <div key={i} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                    <div style={{ display: "flex", gap: 3 }}>
                                        <button onClick={() => moveStat(i, "up")} disabled={i === 0} style={{ padding: "1px 4px", fontSize: 10, background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                                        <button onClick={() => moveStat(i, "down")} disabled={i === data.bottomStats.length - 1} style={{ padding: "1px 4px", fontSize: 10, background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === data.bottomStats.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                                    </div>
                                    <input style={inputStyle} value={stat.text} onChange={(e) => updateStat(i, e.target.value)} />
                                    <button onClick={() => removeStat(i)} style={{ padding: "6px", color: "#cf1322", background: "none", border: "none", cursor: "pointer" }}>✕</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

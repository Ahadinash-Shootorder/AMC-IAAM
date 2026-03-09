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

interface Partner {
    name: string;
    logo: string;
    url: string;
}

export default function EditPartnerships() {
    const [data, setData] = useState({
        title: "",
        description: "",
        buttonText: "",
        buttonUrl: "",
        partners: [] as Partner[]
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
                    const section = sections.find((s: any) => s.sectionType === "PARTNERSHIPS");
                    if (section) {
                        setDynamicId(section.id);
                        const content = section.content || {};
                        setData({
                            title: content.title || "",
                            description: content.description || "",
                            buttonText: content.buttonText || "",
                            buttonUrl: content.buttonUrl || "",
                            partners: Array.isArray(content.partners) ? content.partners : []
                        });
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

    const addPartner = () => {
        setData({ ...data, partners: [...data.partners, { name: "New Partner", logo: "", url: "#" }] });
    };

    const removePartner = (index: number) => {
        setData({ ...data, partners: data.partners.filter((_, i) => i !== index) });
    };

    const updatePartner = (index: number, field: keyof Partner, value: string) => {
        const updated = [...data.partners];
        updated[index] = { ...updated[index], [field]: value };
        setData({ ...data, partners: updated });
    };

    const movePartner = (index: number, direction: "up" | "down") => {
        const updated = [...data.partners];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setData({ ...data, partners: updated });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                    <a href="/admin/pages/home" style={{ fontSize: 13, color: "#193590", textDecoration: "none" }}>← Back</a>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: "#193590", margin: "8px 0 0" }}>Edit Partnerships</h1>
                </div>
                <button
                    onClick={handleSave}
                    style={{ padding: "10px 28px", background: saved ? "#52c41a" : "#193590", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: 600 }}
                >
                    {saved ? "✓ Saved" : "Save Changes"}
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                        <h3 style={{ fontSize: 17, fontWeight: 600, color: "#193590", marginBottom: 20 }}>Section Info</h3>
                        <div style={{ marginBottom: 16 }}>
                            <label style={labelStyle}>Section Title</label>
                            <input
                                style={inputStyle}
                                value={data.title}
                                onChange={(e) => setData({ ...data, title: e.target.value })}
                            />
                        </div>
                        <div style={{ marginBottom: 20 }}>
                            <label style={labelStyle}>Description</label>
                            <textarea
                                style={{ ...inputStyle, minHeight: 120 }}
                                value={data.description}
                                onChange={(e) => setData({ ...data, description: e.target.value })}
                            />
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            <div>
                                <label style={labelStyle}>Join Button Text</label>
                                <input style={inputStyle} value={data.buttonText} onChange={(e) => setData({ ...data, buttonText: e.target.value })} />
                            </div>
                            <div>
                                <label style={labelStyle}>Join Button URL</label>
                                <input style={inputStyle} value={data.buttonUrl} onChange={(e) => setData({ ...data, buttonUrl: e.target.value })} />
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <h3 style={{ fontSize: 17, fontWeight: 600, color: "#193590", margin: 0 }}>Partners List</h3>
                            <button onClick={addPartner} style={{ padding: "6px 12px", background: "#f0f4ff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Add Partner</button>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                            {data.partners.map((partner, i) => (
                                <div key={i} style={{ border: "1px solid #eee", borderRadius: 8, padding: 16, position: "relative" }}>
                                    <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginBottom: 12 }}>
                                        <button onClick={() => movePartner(i, "up")} disabled={i === 0} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                                        <button onClick={() => movePartner(i, "down")} disabled={i === data.partners.length - 1} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === data.partners.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                                        <button onClick={() => removePartner(i)} style={{ padding: "2px 8px", background: "#fff2f0", color: "#cf1322", border: "1px solid #ffa39e", borderRadius: 3, cursor: "pointer", marginLeft: 4 }}>✕</button>
                                    </div>
                                    <div style={{ marginBottom: 12 }}>
                                        <label style={labelStyle}>Partner Name</label>
                                        <input style={inputStyle} value={partner.name} onChange={(e) => updatePartner(i, "name", e.target.value)} />
                                    </div>
                                    <div style={{ marginBottom: 12 }}>
                                        <label style={labelStyle}>Website URL</label>
                                        <input style={inputStyle} value={partner.url} onChange={(e) => updatePartner(i, "url", e.target.value)} />
                                    </div>
                                    <ImageUpload 
                                        label="Logo"
                                        value={partner.logo}
                                        onUpload={(url: string) => updatePartner(i, "logo", url)}
                                        page="home"
                                        section="partnerships"
                                    />
                                </div>
                            ))}
                            {data.partners.length === 0 && <p style={{ textAlign: "center", color: "#888", padding: "20px" }}>No partners added yet.</p>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

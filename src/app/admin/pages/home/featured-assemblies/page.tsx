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

import ImageUpload from "@/components/admin/ImageUpload";

interface Assembly {
    title: string;
    location: string;
    date: string;
    description: string;
    extras: string[];
    imageUrl?: string;
    detailsUrl?: string;
}

export default function EditFeaturedAssemblies() {
    const [data, setData] = useState<{ title: string; assemblies: Assembly[] }>({
        title: "",
        assemblies: [],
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
                    const section = sections.find((s: any) => s.sectionType === "FEATURED_ASSEMBLIES");
                    if (section) {
                        setDynamicId(section.id);
                        setData(section.content || { title: "", assemblies: [] });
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

    const addAssembly = () => {
        const newItem: Assembly = {
            title: "New Assembly",
            location: "",
            date: "",
            description: "",
            extras: [],
            imageUrl: "",
            detailsUrl: "#",
        };
        setData({ ...data, assemblies: [...data.assemblies, newItem] });
    };

    const deleteAssembly = (index: number) => {
        if (!confirm("Are you sure you want to delete this assembly?")) return;
        const updated = data.assemblies.filter((_, i) => i !== index);
        setData({ ...data, assemblies: updated });
    };

    const moveAssembly = (index: number, direction: "up" | "down") => {
        const updated = [...data.assemblies];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setData({ ...data, assemblies: updated });
    };

    const updateAssembly = (index: number, field: keyof Assembly, value: any) => {
        const updated = [...data.assemblies];
        updated[index] = { ...updated[index], [field]: value };
        setData({ ...data, assemblies: updated });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                    <a href="/admin/pages/home" style={{ fontSize: 13, color: "#193590", textDecoration: "none" }}>← Back</a>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: "#193590", margin: "8px 0 0" }}>Featured Assemblies</h1>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                    <button
                        onClick={addAssembly}
                        style={{ padding: "10px 20px", background: "#fff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontWeight: 600 }}
                    >
                        + Add Assembly
                    </button>
                    <button
                        onClick={handleSave}
                        style={{ padding: "10px 28px", background: saved ? "#52c41a" : "#193590", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: 600 }}
                    >
                        {saved ? "✓ Saved" : "Save Changes"}
                    </button>
                </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee", marginBottom: 24 }}>
                <label style={labelStyle}>Section Title</label>
                <input
                    style={inputStyle}
                    value={data.title}
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                />
            </div>

            <h2 style={{ fontSize: 18, color: "#193590", marginBottom: 16 }}>Congress Cards ({data.assemblies.length})</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {data.assemblies.map((assembly, i) => (
                    <div key={i} style={{ background: "#fff", borderRadius: 8, padding: 20, border: "1px solid #ddd", position: "relative" }}>
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginBottom: 12 }}>
                            <button onClick={() => moveAssembly(i, "up")} disabled={i === 0} style={{ padding: "4px 8px", background: "#f0f0f0", border: "1px solid #ccc", borderRadius: 4, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                            <button onClick={() => moveAssembly(i, "down")} disabled={i === data.assemblies.length - 1} style={{ padding: "4px 8px", background: "#f0f0f0", border: "1px solid #ccc", borderRadius: 4, cursor: i === data.assemblies.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                            <button onClick={() => deleteAssembly(i)} style={{ padding: "4px 12px", background: "#fff2f0", color: "#cf1322", border: "1px solid #ffa39e", borderRadius: 4, cursor: "pointer" }}>Delete</button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <div>
                                <label style={labelStyle}>Title</label>
                                <input style={inputStyle} value={assembly.title} onChange={(e) => updateAssembly(i, "title", e.target.value)} />
                            </div>
                            <div>
                                <label style={labelStyle}>Location</label>
                                <input style={inputStyle} value={assembly.location} onChange={(e) => updateAssembly(i, "location", e.target.value)} />
                            </div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <div>
                                <label style={labelStyle}>Date</label>
                                <input style={inputStyle} value={assembly.date} onChange={(e) => updateAssembly(i, "date", e.target.value)} />
                            </div>
                            <div>
                                <label style={labelStyle}>Extras (comma separated)</label>
                                <input style={inputStyle} value={(assembly.extras || []).join(", ")} onChange={(e) => updateAssembly(i, "extras", e.target.value.split(",").map(v => v.trim()).filter(Boolean))} />
                            </div>
                        </div>
                        <label style={labelStyle}>Description</label>
                        <textarea style={{ ...inputStyle, minHeight: 80, marginBottom: 16 }} value={assembly.description} onChange={(e) => updateAssembly(i, "description", e.target.value)} />
                        
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                            <ImageUpload 
                                label="Card Image"
                                value={assembly.imageUrl || ""}
                                onUpload={(url: string) => updateAssembly(i, "imageUrl", url)}
                                page="home"
                                section="featured-assemblies"
                            />
                            <div>
                                <label style={labelStyle}>Details Page URL</label>
                                <input 
                                    style={inputStyle} 
                                    value={assembly.detailsUrl || ""} 
                                    onChange={(e) => updateAssembly(i, "detailsUrl", e.target.value)}
                                    placeholder="e.g. /assemblies/miami"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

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

interface Track {
    name: string;
    icon: string;
}

export default function EditScientificTracks() {
    const [data, setData] = useState<{ title: string; tracks: Track[] }>({
        title: "",
        tracks: [],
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
                    const section = sections.find((s: any) => s.sectionType === "SCIENTIFIC_TRACKS");
                    if (section) {
                        setDynamicId(section.id);
                        setData(section.content || { title: "", tracks: [] });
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

    const addTrack = () => {
        const newItem: Track = {
            name: "New Domain",
            icon: "Energy.svg",
        };
        setData({ ...data, tracks: [...data.tracks, newItem] });
    };

    const deleteTrack = (index: number) => {
        if (!confirm("Are you sure you want to delete this track?")) return;
        const updated = data.tracks.filter((_, i) => i !== index);
        setData({ ...data, tracks: updated });
    };

    const moveTrack = (index: number, direction: "up" | "down") => {
        const updated = [...data.tracks];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        setData({ ...data, tracks: updated });
    };

    const updateTrack = (index: number, field: keyof Track, value: string) => {
        const updated = [...data.tracks];
        updated[index] = { ...updated[index], [field]: value };
        setData({ ...data, tracks: updated });
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <div>
                    <a href="/admin/pages/home" style={{ fontSize: 13, color: "#193590", textDecoration: "none" }}>← Back</a>
                    <h1 style={{ fontSize: 26, fontWeight: 700, color: "#193590", margin: "8px 0 0" }}>Scientific Tracks</h1>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                    <button
                        onClick={addTrack}
                        style={{ padding: "10px 20px", background: "#fff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontWeight: 600 }}
                    >
                        + Add Track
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

            <h2 style={{ fontSize: 18, color: "#193590", marginBottom: 16 }}>Scientific Domains Grid ({data.tracks.length})</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
                {data.tracks.map((track, i) => (
                    <div key={i} style={{ background: "#fff", borderRadius: 8, padding: 16, border: "1px solid #ddd" }}>
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginBottom: 12 }}>
                            <button onClick={() => moveTrack(i, "up")} disabled={i === 0} style={{ padding: "2px 6px", background: "#f0f0f0", border: "1px solid #ccc", borderRadius: 4, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                            <button onClick={() => moveTrack(i, "down")} disabled={i === data.tracks.length - 1} style={{ padding: "2px 6px", background: "#f0f0f0", border: "1px solid #ccc", borderRadius: 4, cursor: i === data.tracks.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                            <button onClick={() => deleteTrack(i)} style={{ padding: "2px 8px", background: "#fff2f0", color: "#cf1322", border: "1px solid #ffa39e", borderRadius: 4, cursor: "pointer", fontSize: 12 }}>Delete</button>
                        </div>
                        <div style={{ marginBottom: 12 }}>
                            <label style={labelStyle}>Domain Name</label>
                            <input style={inputStyle} value={track.name} onChange={(e) => updateTrack(i, "name", e.target.value)} />
                        </div>
                        <div>
                            <ImageUpload 
                                label="Icon (SVG/Image)"
                                value={track.icon}
                                onUpload={(url: string) => updateTrack(i, "icon", url)}
                                page="home"
                                section="scientific-tracks"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

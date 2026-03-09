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

export default function EditPartnerships() {
    const [data, setData] = useState({
        title: "",
        description: "",
        buttonText: "",
        buttonUrl: "",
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
                        setData(section.content || { title: "", description: "", buttonText: "", buttonUrl: "" });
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
                    style={{ padding: "10px 28px", background: saved ? "#52c41a" : "#193590", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                    {saved ? "✓ Saved" : "Save Changes"}
                </button>
            </div>

            <div style={{ background: "#fff", borderRadius: 8, padding: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #eee" }}>
                <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Section Title</label>
                    <input
                        style={inputStyle}
                        value={data.title}
                        onChange={(e) => setData({ ...data, title: e.target.value })}
                    />
                </div>
                <div style={{ marginBottom: 16 }}>
                    <ImageUpload 
                        label="Section Image"
                        value={(data as any).imageUrl || ""}
                        onUpload={(url: string) => setData({ ...data, imageUrl: url } as any)}
                        page="home"
                        section="partnerships"
                    />
                </div>
                <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Description</label>
                    <textarea
                        style={{ ...inputStyle, minHeight: 80 }}
                        value={data.description}
                        onChange={(e) => setData({ ...data, description: e.target.value })}
                    />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                        <label style={labelStyle}>Button Text</label>
                        <input style={inputStyle} value={data.buttonText} onChange={(e) => setData({ ...data, buttonText: e.target.value })} />
                    </div>
                    <div>
                        <label style={labelStyle}>Button URL</label>
                        <input style={inputStyle} value={data.buttonUrl} onChange={(e) => setData({ ...data, buttonUrl: e.target.value })} />
                    </div>
                </div>
            </div>
        </div>
    );
}

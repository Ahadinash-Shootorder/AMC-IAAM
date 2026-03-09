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

export default function EditTopBar() {
    const [data, setData] = useState({
        leftText: "",
        rightText: "",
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
                    const topbar = sections.find((s: any) => s.sectionType === "TOPBAR");
                    if (topbar) {
                        setDynamicId(topbar.id);
                        setData(topbar.content);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch TopBar:", error);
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
            console.error("Failed to save TopBar:", error);
        }
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", padding: "100px" }}>
                <p style={{ color: "#193590", fontWeight: 600 }}>Loading Top Bar...</p>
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
                    <h1
                        style={{
                            fontSize: 26,
                            fontWeight: 700,
                            color: "#193590",
                            margin: 0,
                            fontFamily: "'PT Sans', sans-serif",
                        }}
                    >
                        Top Bar Settings
                    </h1>
                    <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>
                        Manage the global header ribbon text
                    </p>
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
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                    }}
                >
                    <div>
                        <label style={labelStyle}>Left Text</label>
                        <input
                            style={inputStyle}
                            value={data.leftText}
                            onChange={(e) =>
                                setData((p) => ({ ...p, leftText: e.target.value }))
                            }
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Right Text</label>
                        <input
                            style={inputStyle}
                            value={data.rightText}
                            onChange={(e) =>
                                setData((p) => ({ ...p, rightText: e.target.value }))
                            }
                        />
                    </div>
                </div>

                {/* Preview */}
                <div style={{ marginTop: 24 }}>
                    <label style={{ ...labelStyle, marginBottom: 12 }}>Preview</label>
                    <div
                        style={{
                            background: "#193590",
                            padding: "10px 20px",
                            display: "flex",
                            justifyContent: "space-between",
                            borderRadius: 4,
                        }}
                    >
                        <span
                            style={{
                                color: "#fff",
                                fontSize: 12,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                            }}
                        >
                            {data.leftText}
                        </span>
                        <span
                            style={{
                                color: "#fff",
                                fontSize: 12,
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                            }}
                        >
                            {data.rightText}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

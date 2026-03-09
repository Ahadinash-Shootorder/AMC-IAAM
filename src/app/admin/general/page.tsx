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
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#474555",
    marginBottom: 6,
};

const sectionBoxStyle: React.CSSProperties = {
    background: "#fff",
    borderRadius: 8,
    padding: "24px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    border: "1px solid #eee",
    marginBottom: 20,
};

interface FooterLink {
    label: string;
    url: string;
}

interface SocialLink {
    platform: string;
    url: string;
}

export default function GeneralSettings() {
    const [settings, setSettings] = useState({
        siteTitle: "",
        siteDescription: "",
        metaTitle: "",
        metaDescription: "",
        ogTitle: "",
        ogDescription: "",
        copyright: "",
        cookiesDetails: "",
        logoUrl: "",
        faviconUrl: "",
        location: "",
        accreditation: "",
        accreditationFile: "",
        footerLinks: [] as FooterLink[],
        socialLinks: [] as SocialLink[],
        submitAbstractText: "",
        submitAbstractUrl: "",
    });

    const [loading, setLoading] = useState(true);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        async function fetchSettings() {
            try {
                const res = await fetch("/api/admin/general");
                if (res.ok) {
                    const data = await res.json();
                    let footerLinks = data.footerLinks;
                    if (typeof footerLinks === 'string') {
                        try { footerLinks = JSON.parse(footerLinks); } catch (e) { footerLinks = []; }
                    }
                    let socialLinks = data.socialLinks;
                    if (typeof socialLinks === 'string') {
                        try { socialLinks = JSON.parse(socialLinks); } catch (e) { socialLinks = []; }
                    }
                    setSettings({
                        ...data,
                        footerLinks: Array.isArray(footerLinks) ? footerLinks : [],
                        socialLinks: Array.isArray(socialLinks) ? socialLinks : [],
                    });
                }
            } catch (error) {
                console.error("Failed to fetch settings:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchSettings();
    }, []);

    const handleChange = (key: string, value: any) => {
        setSettings((prev) => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const addFooterLink = () => {
        const updated = [...settings.footerLinks, { label: "New Link", url: "#" }];
        handleChange("footerLinks", updated);
    };

    const deleteFooterLink = (index: number) => {
        const updated = settings.footerLinks.filter((_, i) => i !== index);
        handleChange("footerLinks", updated);
    };

    const updateFooterLink = (index: number, field: keyof FooterLink, value: string) => {
        const updated = [...settings.footerLinks];
        updated[index] = { ...updated[index], [field]: value };
        handleChange("footerLinks", updated);
    };

    const moveFooterLink = (index: number, direction: "up" | "down") => {
        const updated = [...settings.footerLinks];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        handleChange("footerLinks", updated);
    };

    const addSocialLink = () => {
        const updated = [...settings.socialLinks, { platform: "facebook", url: "#" }];
        handleChange("socialLinks", updated);
    };

    const deleteSocialLink = (index: number) => {
        const updated = settings.socialLinks.filter((_, i) => i !== index);
        handleChange("socialLinks", updated);
    };

    const updateSocialLink = (index: number, field: keyof SocialLink, value: string) => {
        const updated = [...settings.socialLinks];
        updated[index] = { ...updated[index], [field]: value };
        handleChange("socialLinks", updated);
    };

    const moveSocialLink = (index: number, direction: "up" | "down") => {
        const updated = [...settings.socialLinks];
        const newIndex = direction === "up" ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= updated.length) return;
        [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
        handleChange("socialLinks", updated);
    };

    const handleSave = async () => {
        try {
            const res = await fetch("/api/admin/general", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (error) {
            console.error("Failed to save settings:", error);
        }
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", padding: "100px" }}>
                <p style={{ color: "#193590", fontWeight: 600 }}>Loading settings...</p>
            </div>
        );
    }

    return (
        <div style={{ paddingBottom: 60 }}>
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
                        General Settings
                    </h1>
                    <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>
                        Manage your website&apos;s global configuration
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
                        transition: "background 0.2s",
                    }}
                >
                    {saved ? "✓ Saved" : "Save Settings"}
                </button>
            </div>

            {/* Site Identity */}
            <div style={sectionBoxStyle}>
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
                    Site Identity
                </h3>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                    }}
                >
                    <div>
                        <label style={labelStyle}>Website Title</label>
                        <input
                            style={inputStyle}
                            value={settings.siteTitle}
                            onChange={(e) => handleChange("siteTitle", e.target.value)}
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Copyright Text</label>
                        <input
                            style={inputStyle}
                            value={settings.copyright}
                            onChange={(e) => handleChange("copyright", e.target.value)}
                        />
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                        <label style={labelStyle}>Website Description</label>
                        <textarea
                            style={{ ...inputStyle, minHeight: 80, resize: "vertical" }}
                            value={settings.siteDescription}
                            onChange={(e) =>
                                handleChange("siteDescription", e.target.value)
                            }
                        />
                    </div>
                </div>

                <div style={{ marginTop: 24, padding: 16, background: "#f9f9f9", borderRadius: 6, border: "1px solid #eee" }}>
                    <h4 style={{ fontSize: 14, fontWeight: 600, color: "#193590", marginBottom: 12, margin: 0 }}>Global CTA Configuration (Navbar Button)</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 12 }}>
                        <div>
                            <label style={labelStyle}>CTA Button Text</label>
                            <input
                                style={inputStyle}
                                value={settings.submitAbstractText || ""}
                                onChange={(e) => handleChange("submitAbstractText", e.target.value)}
                                placeholder="e.g. Submit Abstract"
                            />
                        </div>
                        <div>
                            <label style={labelStyle}>CTA Button URL</label>
                            <input
                                style={inputStyle}
                                value={settings.submitAbstractUrl || ""}
                                onChange={(e) => handleChange("submitAbstractUrl", e.target.value)}
                                placeholder="e.g. /submit"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Information */}
            <div style={sectionBoxStyle}>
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
                    Footer Information
                </h3>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                        marginBottom: 24,
                    }}
                >
                    <div>
                        <label style={labelStyle}>Primary Location</label>
                        <input
                            style={inputStyle}
                            value={settings.location}
                            onChange={(e) => handleChange("location", e.target.value)}
                            placeholder="e.g. Stockholm, Sweden"
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Accreditation</label>
                        <input
                            style={inputStyle}
                            value={settings.accreditation}
                            onChange={(e) => handleChange("accreditation", e.target.value)}
                            placeholder="e.g. Observer Organization to UNEP"
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Accreditation File details</label>
                        <input
                            style={inputStyle}
                            value={settings.accreditationFile}
                            onChange={(e) => handleChange("accreditationFile", e.target.value)}
                            placeholder="e.g. Accreditation File No. 1252/2024"
                        />
                    </div>
                </div>

                <div style={{ marginTop: 32 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <h4 style={{ fontSize: 15, fontWeight: 600, color: "#474555", margin: 0 }}>Footer Links</h4>
                        <button onClick={addFooterLink} style={{ padding: "6px 12px", background: "#f0f4ff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Add Link</button>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {settings.footerLinks.map((link, i) => (
                            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, border: "1px solid #eee", borderRadius: 6 }}>
                                <div style={{ display: "flex", gap: 4 }}>
                                    <button onClick={() => moveFooterLink(i, "up")} disabled={i === 0} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                                    <button onClick={() => moveFooterLink(i, "down")} disabled={i === settings.footerLinks.length - 1} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === settings.footerLinks.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                                </div>
                                <input style={{ ...inputStyle, flex: 1 }} value={link.label} onChange={(e) => updateFooterLink(i, "label", e.target.value)} placeholder="Label" />
                                <input style={{ ...inputStyle, flex: 1 }} value={link.url} onChange={(e) => updateFooterLink(i, "url", e.target.value)} placeholder="URL" />
                                <button onClick={() => deleteFooterLink(i)} style={{ padding: "8px 12px", background: "#fff2f0", color: "#cf1322", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13 }}>Delete</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Images */}
            <div style={sectionBoxStyle}>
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
                    Images
                </h3>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                    }}
                >
                    <ImageUpload 
                        label="Logo URL / Path"
                        value={settings.logoUrl}
                        onUpload={(url: string) => handleChange("logoUrl", url)}
                        page="general"
                        section="branding"
                    />
                    <ImageUpload 
                        label="Favicon URL / Path"
                        value={settings.faviconUrl}
                        onUpload={(url: string) => handleChange("faviconUrl", url)}
                        page="general"
                        section="branding"
                    />
                </div>
            </div>

            {/* SEO Meta Tags */}
            <div style={sectionBoxStyle}>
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
                    SEO Meta Tags
                </h3>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                    }}
                >
                    <div>
                        <label style={labelStyle}>Meta Title</label>
                        <input
                            style={inputStyle}
                            value={settings.metaTitle}
                            onChange={(e) => handleChange("metaTitle", e.target.value)}
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>Meta Description</label>
                        <input
                            style={inputStyle}
                            value={settings.metaDescription}
                            onChange={(e) =>
                                handleChange("metaDescription", e.target.value)
                            }
                        />
                    </div>
                </div>
            </div>

            {/* Social Media */}
            <div style={sectionBoxStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid #eee" }}>
                    <h3 style={{ fontSize: 17, fontWeight: 600, color: "#193590", margin: 0 }}>Social Media Profiles</h3>
                    <button onClick={addSocialLink} style={{ padding: "6px 12px", background: "#f0f4ff", color: "#193590", border: "1px solid #193590", borderRadius: 4, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Add Link</button>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {settings.socialLinks.map((link, i) => (
                        <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: 12, border: "1px solid #eee", borderRadius: 6 }}>
                            <div style={{ display: "flex", gap: 4 }}>
                                <button onClick={() => moveSocialLink(i, "up")} disabled={i === 0} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === 0 ? "not-allowed" : "pointer" }}>▲</button>
                                <button onClick={() => moveSocialLink(i, "down")} disabled={i === settings.socialLinks.length - 1} style={{ padding: "2px 6px", background: "#f9f9f9", border: "1px solid #ddd", borderRadius: 3, cursor: i === settings.socialLinks.length - 1 ? "not-allowed" : "pointer" }}>▼</button>
                            </div>
                            <div style={{ flex: 1 }}>
                                <label style={labelStyle}>Platform</label>
                                <select 
                                    style={inputStyle} 
                                    value={link.platform} 
                                    onChange={(e) => updateSocialLink(i, "platform", e.target.value)}
                                >
                                    <option value="facebook">Facebook</option>
                                    <option value="twitter">Twitter / X</option>
                                    <option value="linkedin">LinkedIn</option>
                                    <option value="instagram">Instagram</option>
                                    <option value="youtube">YouTube</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div style={{ flex: 2 }}>
                                <label style={labelStyle}>Profile URL</label>
                                <input style={inputStyle} value={link.url} onChange={(e) => updateSocialLink(i, "url", e.target.value)} placeholder="https://..." />
                            </div>
                            <button onClick={() => deleteSocialLink(i)} style={{ marginTop: 22, padding: "8px 12px", background: "#fff2f0", color: "#cf1322", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13 }}>✕</button>
                        </div>
                    ))}
                    {settings.socialLinks.length === 0 && <p style={{ textAlign: "center", color: "#888", padding: "10px" }}>No social links added yet.</p>}
                </div>
            </div>

            {/* Open Graph */}
            <div style={sectionBoxStyle}>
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
                    Open Graph (Social Media)
                </h3>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 20,
                    }}
                >
                    <div>
                        <label style={labelStyle}>OG Title</label>
                        <input
                            style={inputStyle}
                            value={settings.ogTitle}
                            onChange={(e) => handleChange("ogTitle", e.target.value)}
                        />
                    </div>
                    <div>
                        <label style={labelStyle}>OG Description</label>
                        <input
                            style={inputStyle}
                            value={settings.ogDescription}
                            onChange={(e) => handleChange("ogDescription", e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Cookies */}
            <div style={sectionBoxStyle}>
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
                    Cookies Policy
                </h3>
                <div>
                    <label style={labelStyle}>Cookies Details</label>
                    <textarea
                        style={{ ...inputStyle, minHeight: 120, resize: "vertical" }}
                        value={settings.cookiesDetails}
                        onChange={(e) => handleChange("cookiesDetails", e.target.value)}
                        placeholder="Enter cookies policy details..."
                    />
                    <p
                        style={{
                            fontSize: 12,
                            color: "#aaa",
                            marginTop: 4,
                        }}
                    >
                        TinyMCE rich text editor will be integrated here when database is
                        connected.
                    </p>
                </div>
            </div>
        </div>
    );
}

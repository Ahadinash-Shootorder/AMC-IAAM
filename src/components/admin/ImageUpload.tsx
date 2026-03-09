"use client";
import { useState, useRef } from "react";
import Image from "next/image";

interface ImageUploadProps {
    value?: string;
    onUpload: (url: string) => void;
    page: string;
    section: string;
    label?: string;
}

export default function ImageUpload({ value, onUpload, page, section, label }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(value);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Show local preview immediately
        const localPreview = URL.createObjectURL(file);
        setPreview(localPreview);

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("page", page);
        formData.append("section", section);

        try {
            const res = await fetch("/api/admin/upload", {
                method: "POST",
                body: formData,
            });

            if (res.ok) {
                const data = await res.json();
                onUpload(data.url);
                setPreview(data.url);
            } else {
                alert("Upload failed");
            }
        } catch (error) {
            console.error("Upload error:", error);
            alert("Upload error");
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async () => {
        if (!value || !confirm("Are you sure you want to delete this image from the server?")) return;

        try {
            const res = await fetch(`/api/admin/upload?url=${encodeURIComponent(value)}`, {
                method: "DELETE",
            });

            if (res.ok) {
                onUpload("");
                setPreview("");
            }
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    return (
        <div style={{ marginBottom: 20 }}>
            {label && (
                <label
                    style={{
                        display: "block",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#474555",
                        marginBottom: 6,
                    }}
                >
                    {label}
                </label>
            )}

            <div
                style={{
                    border: "1px dashed #d9d9d9",
                    borderRadius: 8,
                    padding: 24,
                    textAlign: "center",
                    background: "#fafafa",
                    position: "relative",
                    minHeight: 120,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                {preview ? (
                    <div style={{ width: "100%", position: "relative" }}>
                        <div style={{ width: "100%", position: "relative", minHeight: 200 }}>
                            <Image
                                src={preview}
                                alt="Preview"
                                fill
                                style={{ 
                                    objectFit: "contain",
                                    borderRadius: 4, 
                                }}
                                unoptimized={preview.startsWith('blob:')}
                            />
                        </div>
                        <div style={{ marginTop: 12, display: "flex", gap: 10, justifyContent: "center" }}>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                                style={{
                                    padding: "6px 12px",
                                    fontSize: 12,
                                    background: "#fff",
                                    border: "1px solid #d9d9d9",
                                    borderRadius: 4,
                                    cursor: "pointer",
                                }}
                            >
                                {uploading ? "Uploading..." : "Change Image"}
                            </button>
                            <button
                                onClick={handleDelete}
                                style={{
                                    padding: "6px 12px",
                                    fontSize: 12,
                                    background: "#fff2f0",
                                    color: "#cf1322",
                                    border: "1px solid #ffccc7",
                                    borderRadius: 4,
                                    cursor: "pointer",
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ) : (
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        style={{ cursor: "pointer", color: "#888" }}
                    >
                        <div style={{ fontSize: 24, marginBottom: 8 }}>📁</div>
                        <div style={{ fontSize: 13 }}>Click to upload or drag image here</div>
                        {uploading && <div style={{ marginTop: 8, color: "#193590" }}>Uploading...</div>}
                    </div>
                )}

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    style={{ display: "none" }}
                />
            </div>
        </div>
    );
}

"use client";
import { useState, useEffect } from "react";

interface MenuItem {
    id: number;
    label: string;
    url: string;
    order: number;
    isActive: boolean;
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px 12px",
    border: "1px solid #d9d9d9",
    borderRadius: 4,
    fontSize: 14,
    outline: "none",
    boxSizing: "border-box" as const,
};

export default function MenuManagement() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [newItem, setNewItem] = useState({ label: "", url: "#" });
    const [showAdd, setShowAdd] = useState(false);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        fetchMenu();
    }, []);

    async function fetchMenu() {
        try {
            const res = await fetch("/api/admin/menu");
            if (res.ok) {
                const data = await res.json();
                setMenuItems(data);
            }
        } catch (error) {
            console.error("Failed to fetch menu:", error);
        } finally {
            setLoading(false);
        }
    }

    const handleEdit = (id: number, field: keyof MenuItem, value: string | boolean | number) => {
        setMenuItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this item?")) return;
        try {
            const res = await fetch(`/api/admin/menu?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                setMenuItems((prev) => prev.filter((item) => item.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete item:", error);
        }
    };

    const handleAdd = async () => {
        if (!newItem.label.trim()) return;
        try {
            const res = await fetch("/api/admin/menu", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newItem),
            });
            if (res.ok) {
                const result = await res.json();
                setMenuItems((prev) => [...prev, result.data]);
                setNewItem({ label: "", url: "#" });
                setShowAdd(false);
            }
        } catch (error) {
            console.error("Failed to add item:", error);
        }
    };

    const handleMoveUp = (id: number) => {
        const idx = menuItems.findIndex((m) => m.id === id);
        if (idx <= 0) return;
        const updated = [...menuItems];
        [updated[idx - 1], updated[idx]] = [updated[idx], updated[idx - 1]];
        updated.forEach((item, i) => (item.order = i + 1));
        setMenuItems(updated);
    };

    const handleMoveDown = (id: number) => {
        const idx = menuItems.findIndex((m) => m.id === id);
        if (idx >= menuItems.length - 1) return;
        const updated = [...menuItems];
        [updated[idx], updated[idx + 1]] = [updated[idx + 1], updated[idx]];
        updated.forEach((item, i) => (item.order = i + 1));
        setMenuItems(updated);
    };

    const handleSave = async () => {
        try {
            const res = await fetch("/api/admin/menu", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(menuItems),
            });
            if (res.ok) {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            }
        } catch (error) {
            console.error("Failed to save menu:", error);
        }
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", padding: "100px" }}>
                <p style={{ color: "#193590", fontWeight: 600 }}>Loading menu...</p>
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
                        Menu Management
                    </h1>
                    <p style={{ color: "#888", fontSize: 14, marginTop: 4 }}>
                        Manage navigation links shown in the header
                    </p>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                    <button
                        onClick={() => setShowAdd(!showAdd)}
                        style={{
                            padding: "10px 20px",
                            background: "#fff",
                            color: "#193590",
                            border: "1px solid #193590",
                            borderRadius: 4,
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: "pointer",
                        }}
                    >
                        + Add Item
                    </button>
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
                        {saved ? "✓ Saved" : "Save Menu"}
                    </button>
                </div>
            </div>

            {/* Add New Item Form */}
            {showAdd && (
                <div
                    style={{
                        background: "#fff",
                        borderRadius: 8,
                        padding: 20,
                        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                        border: "1px solid #eee",
                        marginBottom: 20,
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-end",
                    }}
                >
                    <div style={{ flex: 1 }}>
                        <label
                            style={{
                                display: "block",
                                fontSize: 13,
                                fontWeight: 600,
                                color: "#474555",
                                marginBottom: 4,
                            }}
                        >
                            Label
                        </label>
                        <input
                            style={inputStyle}
                            value={newItem.label}
                            onChange={(e) =>
                                setNewItem((p) => ({ ...p, label: e.target.value }))
                            }
                            placeholder="Menu label"
                        />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label
                            style={{
                                display: "block",
                                fontSize: 13,
                                fontWeight: 600,
                                color: "#474555",
                                marginBottom: 4,
                            }}
                        >
                            URL
                        </label>
                        <input
                            style={inputStyle}
                            value={newItem.url}
                            onChange={(e) =>
                                setNewItem((p) => ({ ...p, url: e.target.value }))
                            }
                            placeholder="#"
                        />
                    </div>
                    <button
                        onClick={handleAdd}
                        style={{
                            padding: "9px 20px",
                            background: "#193590",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            fontSize: 14,
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                        }}
                    >
                        Add
                    </button>
                </div>
            )}

            {/* Menu Items Table */}
            <div
                style={{
                    background: "#fff",
                    borderRadius: 8,
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    border: "1px solid #eee",
                    overflow: "hidden",
                }}
            >
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        fontSize: 14,
                    }}
                >
                    <thead>
                        <tr style={{ background: "#f8f9fc" }}>
                            <th
                                style={{
                                    textAlign: "left",
                                    padding: "12px 16px",
                                    color: "#474555",
                                    fontWeight: 600,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                Order
                            </th>
                            <th
                                style={{
                                    textAlign: "left",
                                    padding: "12px 16px",
                                    color: "#474555",
                                    fontWeight: 600,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                Label
                            </th>
                            <th
                                style={{
                                    textAlign: "left",
                                    padding: "12px 16px",
                                    color: "#474555",
                                    fontWeight: 600,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                URL
                            </th>
                            <th
                                style={{
                                    textAlign: "center",
                                    padding: "12px 16px",
                                    color: "#474555",
                                    fontWeight: 600,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                Active
                            </th>
                            <th
                                style={{
                                    textAlign: "center",
                                    padding: "12px 16px",
                                    color: "#474555",
                                    fontWeight: 600,
                                    borderBottom: "1px solid #eee",
                                }}
                            >
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {menuItems
                            .sort((a, b) => a.order - b.order)
                            .map((item) => (
                                <tr
                                    key={item.id}
                                    style={{ borderBottom: "1px solid #f0f0f0" }}
                                >
                                    <td style={{ padding: "10px 16px" }}>
                                        <div style={{ display: "flex", gap: 4 }}>
                                            <button
                                                onClick={() => handleMoveUp(item.id)}
                                                style={{
                                                    background: "none",
                                                    border: "1px solid #ddd",
                                                    borderRadius: 3,
                                                    cursor: "pointer",
                                                    padding: "2px 6px",
                                                    fontSize: 12,
                                                }}
                                            >
                                                ▲
                                            </button>
                                            <button
                                                onClick={() => handleMoveDown(item.id)}
                                                style={{
                                                    background: "none",
                                                    border: "1px solid #ddd",
                                                    borderRadius: 3,
                                                    cursor: "pointer",
                                                    padding: "2px 6px",
                                                    fontSize: 12,
                                                }}
                                            >
                                                ▼
                                            </button>
                                        </div>
                                    </td>
                                    <td style={{ padding: "10px 16px" }}>
                                        {editingId === item.id ? (
                                            <input
                                                style={{ ...inputStyle, width: 180 }}
                                                value={item.label}
                                                onChange={(e) =>
                                                    handleEdit(item.id, "label", e.target.value)
                                                }
                                            />
                                        ) : (
                                            <span style={{ fontWeight: 500 }}>{item.label}</span>
                                        )}
                                    </td>
                                    <td style={{ padding: "10px 16px" }}>
                                        {editingId === item.id ? (
                                            <input
                                                style={{ ...inputStyle, width: 180 }}
                                                value={item.url}
                                                onChange={(e) =>
                                                    handleEdit(item.id, "url", e.target.value)
                                                }
                                            />
                                        ) : (
                                            <span style={{ color: "#888" }}>{item.url}</span>
                                        )}
                                    </td>
                                    <td style={{ padding: "10px 16px", textAlign: "center" }}>
                                        <input
                                            type="checkbox"
                                            checked={item.isActive}
                                            onChange={(e) =>
                                                handleEdit(item.id, "isActive", e.target.checked)
                                            }
                                            style={{ cursor: "pointer", width: 16, height: 16 }}
                                        />
                                    </td>
                                    <td style={{ padding: "10px 16px", textAlign: "center" }}>
                                        <div
                                            style={{
                                                display: "flex",
                                                gap: 6,
                                                justifyContent: "center",
                                            }}
                                        >
                                            <button
                                                onClick={() =>
                                                    setEditingId(
                                                        editingId === item.id ? null : item.id
                                                    )
                                                }
                                                style={{
                                                    padding: "5px 12px",
                                                    background:
                                                        editingId === item.id ? "#52c41a" : "#f0f4ff",
                                                    color:
                                                        editingId === item.id ? "#fff" : "#193590",
                                                    border: "none",
                                                    borderRadius: 3,
                                                    fontSize: 12,
                                                    cursor: "pointer",
                                                    fontWeight: 500,
                                                }}
                                            >
                                                {editingId === item.id ? "Done" : "Edit"}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                style={{
                                                    padding: "5px 12px",
                                                    background: "#fff2f0",
                                                    color: "#cf1322",
                                                    border: "none",
                                                    borderRadius: 3,
                                                    fontSize: 12,
                                                    cursor: "pointer",
                                                    fontWeight: 500,
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

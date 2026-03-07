"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError("Invalid email or password");
            setLoading(false);
        } else {
            router.push("/admin");
            router.refresh();
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#f0f2f5",
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            }}
        >
            <div
                style={{
                    width: "100%",
                    maxWidth: 420,
                    background: "#fff",
                    borderRadius: 8,
                    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
                    padding: "48px 36px 36px",
                }}
            >
                <div style={{ textAlign: "center", marginBottom: 32 }}>
                    <h1
                        style={{
                            fontSize: 28,
                            fontWeight: 700,
                            color: "#193590",
                            margin: 0,
                            fontFamily: "'PT Sans', sans-serif",
                        }}
                    >
                        AMC Admin
                    </h1>
                    <p style={{ color: "#888", fontSize: 14, marginTop: 8 }}>
                        Sign in to manage your website
                    </p>
                </div>

                {error && (
                    <div
                        style={{
                            background: "#fff2f0",
                            border: "1px solid #ffccc7",
                            borderRadius: 4,
                            padding: "10px 14px",
                            marginBottom: 20,
                            color: "#cf1322",
                            fontSize: 14,
                        }}
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: 20 }}>
                        <label
                            style={{
                                display: "block",
                                fontSize: 14,
                                fontWeight: 600,
                                color: "#474555",
                                marginBottom: 6,
                            }}
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email"
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                border: "1px solid #d9d9d9",
                                borderRadius: 4,
                                fontSize: 15,
                                outline: "none",
                                boxSizing: "border-box",
                                transition: "border-color 0.2s",
                            }}
                            onFocus={(e) => (e.target.style.borderColor = "#193590")}
                            onBlur={(e) => (e.target.style.borderColor = "#d9d9d9")}
                        />
                    </div>

                    <div style={{ marginBottom: 28 }}>
                        <label
                            style={{
                                display: "block",
                                fontSize: 14,
                                fontWeight: 600,
                                color: "#474555",
                                marginBottom: 6,
                            }}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Enter your password"
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                border: "1px solid #d9d9d9",
                                borderRadius: 4,
                                fontSize: 15,
                                outline: "none",
                                boxSizing: "border-box",
                                transition: "border-color 0.2s",
                            }}
                            onFocus={(e) => (e.target.style.borderColor = "#193590")}
                            onBlur={(e) => (e.target.style.borderColor = "#d9d9d9")}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            width: "100%",
                            padding: "12px",
                            background: loading ? "#6b7db8" : "#193590",
                            color: "#fff",
                            border: "none",
                            borderRadius: 4,
                            fontSize: 16,
                            fontWeight: 600,
                            cursor: loading ? "not-allowed" : "pointer",
                            transition: "background 0.2s",
                        }}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>
            </div>
        </div>
    );
}

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "settings.json");

function readSettings() {
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } catch {
        return {};
    }
}

function writeSettings(data: Record<string, string>) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
    const settings = readSettings();
    return NextResponse.json(settings);
}

export async function PUT(request: Request) {
    const body = await request.json();
    writeSettings(body);
    return NextResponse.json({ success: true, data: body });
}

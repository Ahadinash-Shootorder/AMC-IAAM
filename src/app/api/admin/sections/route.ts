import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "sections.json");

function readSections() {
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

function writeSections(data: any[]) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
    const sections = readSections();
    return NextResponse.json(sections);
}

export async function PUT(request: Request) {
    const body = await request.json();
    const { id, content } = body;
    const sections = readSections();
    const index = sections.findIndex((s: any) => s.id === id);
    if (index !== -1) {
        sections[index].content = content;
        writeSections(sections);
        return NextResponse.json({ success: true, data: sections[index] });
    }
    return NextResponse.json({ success: false, error: "Section not found" }, { status: 404 });
}

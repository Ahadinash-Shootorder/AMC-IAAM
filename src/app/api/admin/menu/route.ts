import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "menu.json");

interface MenuItem {
    id: number;
    label: string;
    url: string;
    order: number;
    isActive: boolean;
}

function readMenu(): MenuItem[] {
    try {
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } catch {
        return [];
    }
}

function writeMenu(data: MenuItem[]) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET() {
    const menuItems = readMenu();
    return NextResponse.json(menuItems);
}

export async function POST(request: Request) {
    const body = await request.json();
    const menuItems = readMenu();
    const maxId = Math.max(0, ...menuItems.map((m) => m.id));
    const maxOrder = Math.max(0, ...menuItems.map((m) => m.order));
    const newItem: MenuItem = {
        id: maxId + 1,
        label: body.label,
        url: body.url || "#",
        order: maxOrder + 1,
        isActive: true,
    };
    menuItems.push(newItem);
    writeMenu(menuItems);
    return NextResponse.json({ success: true, data: newItem });
}

export async function PUT(request: Request) {
    const body = await request.json();
    writeMenu(body);
    return NextResponse.json({ success: true, data: body });
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    let menuItems = readMenu();
    menuItems = menuItems.filter((item) => item.id !== id);
    writeMenu(menuItems);
    return NextResponse.json({ success: true });
}

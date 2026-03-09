import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const dbSettings = await prisma.generalSettings.findMany();
        const settings = dbSettings.reduce((acc, curr) => {
            let parsedValue = curr.value;
            try {
                // Try to parse if it looks like JSON (starts with [ or {)
                if (curr.value.startsWith('[') || curr.value.startsWith('{')) {
                    parsedValue = JSON.parse(curr.value);
                }
            } catch (e) {
                // If parsing fails, keep the original string value
                parsedValue = curr.value;
            }
            acc[curr.key] = parsedValue;
            return acc;
        }, {} as Record<string, any>);
        
        return NextResponse.json(settings);
    } catch (error) {
        console.error("Failed to fetch settings:", error);
        return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        
        // Update settings in database
        for (const [key, value] of Object.entries(body)) {
            const strValue = typeof value === 'string' ? value : JSON.stringify(value);
            await prisma.generalSettings.upsert({
                where: { key: key },
                update: { value: strValue },
                create: { key: key, value: strValue }
            });
        }
        
        return NextResponse.json({ success: true, data: body });
    } catch (error) {
        console.error("Failed to update settings:", error);
        return NextResponse.json({ error: "Failed to update settings" }, { status: 500 });
    }
}

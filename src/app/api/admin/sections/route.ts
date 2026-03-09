import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const sections = await prisma.section.findMany({
            where: {
                page: { slug: 'home' }
            },
            orderBy: { order: 'asc' }
        });
        return NextResponse.json(sections);
    } catch (error) {
        console.error("Failed to fetch sections:", error);
        return NextResponse.json({ error: "Failed to fetch sections" }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const { id, content } = body;

        const updatedSection = await prisma.section.update({
            where: { id: Number(id) },
            data: { content: content }
        });

        return NextResponse.json({ success: true, data: updatedSection });
    } catch (error) {
        console.error("Failed to update section:", error);
        return NextResponse.json({ success: false, error: "Section not found or update failed" }, { status: 404 });
    }
}

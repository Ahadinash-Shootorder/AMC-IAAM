import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
    try {
        const menuItems = await prisma.menu.findMany({
            orderBy: { order: 'asc' }
        });
        return NextResponse.json(menuItems);
    } catch (error) {
        console.error("Failed to fetch menu:", error);
        return NextResponse.json({ error: "Failed to fetch menu" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        
        const lastItem = await prisma.menu.findFirst({
            orderBy: { order: 'desc' }
        });
        const nextOrder = (lastItem?.order ?? 0) + 1;

        const newItem = await prisma.menu.create({
            data: {
                label: body.label,
                url: body.url || "#",
                order: nextOrder,
                isActive: true,
            }
        });

        return NextResponse.json({ success: true, data: newItem });
    } catch (error) {
        console.error("Failed to create menu item:", error);
        return NextResponse.json({ error: "Failed to create menu item" }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const body = await request.json();
        
        if (Array.isArray(body)) {
            // Bulk update (reordering)
            for (const item of body) {
                await prisma.menu.update({
                    where: { id: item.id },
                    data: {
                        label: item.label,
                        url: item.url,
                        order: item.order,
                        isActive: item.isActive,
                    }
                });
            }
        } else {
            // Single update
            await prisma.menu.update({
                where: { id: body.id },
                data: {
                    label: body.label,
                    url: body.url,
                    order: body.order,
                    isActive: body.isActive,
                }
            });
        }
        
        return NextResponse.json({ success: true, data: body });
    } catch (error) {
        console.error("Failed to update menu:", error);
        return NextResponse.json({ error: "Failed to update menu" }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = Number(searchParams.get("id"));
        
        await prisma.menu.delete({
            where: { id }
        });
        
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Failed to delete menu item:", error);
        return NextResponse.json({ error: "Failed to delete menu item" }, { status: 500 });
    }
}

import { NextResponse } from "next/server";
import { saveUploadedFile, deleteUploadedFile } from "@/lib/storage";

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File;
        const page = formData.get("page") as string || "general";
        const section = formData.get("section") as string || "misc";

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        const publicUrl = await saveUploadedFile(file, page, section);

        return NextResponse.json({ 
            success: true, 
            url: publicUrl 
        });
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json({ error: "Upload failed" }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const url = searchParams.get("url");

        if (!url) {
            return NextResponse.json({ error: "No URL provided" }, { status: 400 });
        }

        await deleteUploadedFile(url);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete error:", error);
        return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
}

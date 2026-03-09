import fs from "fs";
import path from "path";
import { promisify } from "util";

const writeFile = promisify(fs.writeFile);
const mkdir = promisify(fs.mkdir);
const unlink = promisify(fs.unlink);

const UPLOADS_ROOT = path.join(process.cwd(), "public", "uploads");

/**
 * Ensures the target directory exists.
 */
async function ensureDir(dirPath: string) {
    if (!fs.existsSync(dirPath)) {
        await mkdir(dirPath, { recursive: true });
    }
}

/**
 * Saves a file to the specified page and section directory.
 * Returns the public URL path.
 */
export async function saveUploadedFile(file: File, page: string, section: string): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filenames and paths
    const sanitizedPage = page.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const sanitizedSection = section.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const fileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");

    const relativeDir = path.join(sanitizedPage, sanitizedSection);
    const absoluteDir = path.join(UPLOADS_ROOT, relativeDir);
    
    await ensureDir(absoluteDir);

    const absolutePath = path.join(absoluteDir, fileName);
    await writeFile(absolutePath, buffer);

    // Return the public path used in <img> tags
    return `/uploads/${sanitizedPage}/${sanitizedSection}/${fileName}`;
}

/**
 * Deletes a file from the public/uploads directory.
 */
export async function deleteUploadedFile(publicUrl: string): Promise<void> {
    if (!publicUrl.startsWith("/uploads/")) return;

    const relativePath = publicUrl.replace("/uploads/", "");
    const absolutePath = path.join(UPLOADS_ROOT, relativePath);

    try {
        if (fs.existsSync(absolutePath)) {
            await unlink(absolutePath);
        }
    } catch (error) {
        console.error(`Failed to delete file at ${absolutePath}:`, error);
    }
}

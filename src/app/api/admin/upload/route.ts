import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin, jsonError } from "@/lib/api-helpers";
import { uploadFileToPersistentStorage, validateUploadFile } from "@/lib/media-storage";

export async function POST(req: NextRequest) {
  const { errorResponse } = await requireAdmin();
  if (errorResponse) return errorResponse;

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "general");
    const kindParam = String(formData.get("kind") || "any");
    const kind = kindParam === "image" || kindParam === "pdf" ? kindParam : "any";

    if (!(file instanceof File)) {
      return jsonError("No file provided", 400);
    }

    const validationError = validateUploadFile(file, kind);
    if (validationError) {
      return jsonError(validationError, 400);
    }

    const result = await uploadFileToPersistentStorage(file, folder);

    const media = await prisma.media.create({
      data: {
        filename: file.name,
        url: result.url,
        mimeType: file.type,
        sizeBytes: file.size,
        folder,
        altText: String(formData.get("altText") || file.name),
        storageProvider: result.storageProvider,
      },
    });

    revalidatePath("/admin/media");
    return NextResponse.json({ media }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return jsonError(message, 500);
  }
}

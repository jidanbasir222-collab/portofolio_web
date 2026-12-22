import crypto from "crypto";

export interface UploadResult {
  url: string;
  storageProvider: "VERCEL_BLOB" | "CLOUDINARY" | "LOCAL";
}

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const ALLOWED_PDF_TYPES = new Set(["application/pdf"]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10MB

export function validateUploadFile(file: File, kind: "image" | "pdf" | "any" = "any"): string | null {
  const isImage = ALLOWED_IMAGE_TYPES.has(file.type);
  const isPdf = ALLOWED_PDF_TYPES.has(file.type);

  if (kind === "image" && !isImage) {
    return "Only JPEG, PNG, WebP, or GIF images are allowed.";
  }
  if (kind === "pdf" && !isPdf) {
    return "Only PDF files are allowed.";
  }
  if (kind === "any" && !isImage && !isPdf) {
    return "Only images (JPEG, PNG, WebP, GIF) and PDF files are allowed.";
  }

  if (isImage && file.size > MAX_IMAGE_BYTES) {
    return "Image file size must be 5MB or less.";
  }
  if (isPdf && file.size > MAX_PDF_BYTES) {
    return "PDF file size must be 10MB or less.";
  }

  return null;
}

export function isCloudStorageConfigured(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
      (process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
        process.env.CLOUDINARY_API_KEY?.trim() &&
        process.env.CLOUDINARY_API_SECRET?.trim())
  );
}

export async function uploadFileToPersistentStorage(file: File, folder = "portfolio"): Promise<UploadResult> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const uniqueSuffix = crypto.randomBytes(6).toString("hex");
  const filename = `${Date.now()}-${uniqueSuffix}-${safeName}`;

  // 1. Prefer Vercel Blob if configured
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (blobToken) {
    const arrayBuffer = await file.arrayBuffer();
    const res = await fetch(`https://blob.vercel-storage.com/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${blobToken}`,
        "x-content-type": file.type,
        "x-api-version": "7",
      },
      body: arrayBuffer,
    });
    if (!res.ok) {
      throw new Error(`Vercel Blob upload failed (${res.status})`);
    }
    const data = (await res.json()) as { url: string };
    return { url: data.url, storageProvider: "VERCEL_BLOB" };
  }

  // 2. Fallback to Cloudinary if configured
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (cloudName && apiKey && apiSecret) {
    const timestamp = Math.floor(Date.now() / 1000);
    const cleanFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, "");
    const signatureString = `folder=${cleanFolder}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash("sha1").update(signatureString).digest("hex");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", cleanFolder);
    formData.append("timestamp", String(timestamp));
    formData.append("api_key", apiKey);
    formData.append("signature", signature);

    const resourceType = file.type === "application/pdf" ? "raw" : "image";
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      throw new Error(`Cloudinary upload failed (${res.status})`);
    }
    const data = (await res.json()) as { secure_url: string };
    return { url: data.secure_url, storageProvider: "CLOUDINARY" };
  }

  // 3. On Vercel without cloud storage, fail explicitly rather than writing ephemeral files
  if (process.env.VERCEL) {
    throw new Error(
      "Persistent cloud storage is required on Vercel. Configure BLOB_READ_WRITE_TOKEN or CLOUDINARY_* variables, or paste an external HTTPS URL."
    );
  }

  // 4. Local development only fallback into  uploads (never relied upon in Vercel production)
  const fs = await import("fs/promises");
  const path = await import("path");
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder.replace(/[^a-zA-Z0-9_-]/g, ""));
  await fs.mkdir(uploadDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadDir, filename), buffer);
  return {
    url: `/uploads/${folder.replace(/[^a-zA-Z0-9_-]/g, "")}/${filename}`,
    storageProvider: "LOCAL",
  };
}

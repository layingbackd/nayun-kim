import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getBearerToken, isValidAdminToken } from "@/lib/admin-auth";

const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".mp4"]);

function safeFileName(original) {
  const ext = path.extname(original || "").toLowerCase();
  if (!ALLOWED_EXT.has(ext)) return null;
  const base =
    path
      .basename(original, ext)
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "file";
  return `${Date.now()}-${base}${ext}`;
}

export async function POST(request) {
  if (!isValidAdminToken(getBearerToken(request))) {
    return Response.json({ ok: false, error: "로그인이 필요합니다." }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") {
    return Response.json({ ok: false, error: "파일이 없습니다." }, { status: 400 });
  }

  const filename = safeFileName(file.name);
  if (!filename) {
    return Response.json({ ok: false, error: "이미지, SVG, MP4만 올릴 수 있습니다." }, { status: 400 });
  }

  try {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(uploadDir, filename), buffer);
    return Response.json({ ok: true, url: `/uploads/${filename}` });
  } catch {
    return Response.json(
      {
        ok: false,
        error: "배포된 서버에서는 파일을 바로 올릴 수 없습니다. 로컬에서 올린 뒤 다시 배포하세요.",
      },
      { status: 503 }
    );
  }
}

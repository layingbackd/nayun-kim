import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getBearerToken, isValidAdminToken } from "@/lib/admin-auth";

const contentPath = path.join(process.cwd(), "data", "content.json");

function unauthorized() {
  return Response.json({ ok: false, error: "로그인이 필요합니다." }, { status: 401 });
}

export async function GET(request) {
  if (!isValidAdminToken(getBearerToken(request))) return unauthorized();
  const content = JSON.parse(await readFile(contentPath, "utf8"));
  return Response.json({ ok: true, content });
}

export async function POST(request) {
  if (!isValidAdminToken(getBearerToken(request))) return unauthorized();
  const body = await request.json().catch(() => ({}));
  if (!body.content || typeof body.content !== "object") {
    return Response.json({ ok: false, error: "저장할 내용이 없습니다." }, { status: 400 });
  }

  try {
    await writeFile(contentPath, `${JSON.stringify(body.content, null, 2)}\n`, "utf8");
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      {
        ok: false,
        error: "배포된 서버에서는 파일을 바로 저장할 수 없습니다. 로컬에서 수정한 뒤 다시 배포하세요.",
      },
      { status: 503 }
    );
  }
}

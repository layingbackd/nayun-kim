import { createAdminToken, getAdminPassword } from "@/lib/admin-auth";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  if (body.password !== getAdminPassword()) {
    return Response.json({ ok: false, error: "비밀번호가 올바르지 않습니다." }, { status: 401 });
  }
  return Response.json({ ok: true, token: createAdminToken() });
}

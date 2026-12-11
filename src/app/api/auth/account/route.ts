import { NextRequest, NextResponse } from "next/server";
import { deleteUserAccount, getCurrentSession } from "@/lib/server/auth";
import { securityLog, verifySameOrigin } from "@/lib/server/security";

export async function DELETE(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    securityLog("csrf_origin_blocked", { route: "/api/auth/account" });
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 });
  }

  try {
    const session = await getCurrentSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await deleteUserAccount(session.user.id);
    securityLog("auth_account_deleted", { userId: session.user.id });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/auth/account error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus akun." },
      { status: 500 }
    );
  }
}

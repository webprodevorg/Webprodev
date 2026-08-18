import { NextRequest, NextResponse } from "next/server";
import { cookieValida } from "@/lib/mailAuth";
import { getAdjunto } from "@/lib/mailDb";

export const maxDuration = 60;

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!cookieValida(req.cookies.get("wpd_mail")?.value)) {
    return NextResponse.json({ error: "no sesión" }, { status: 401 });
  }
  const { id } = await params;
  const a = await getAdjunto(id);
  if (!a?.data) return NextResponse.json({ error: "no adjunto" }, { status: 404 });

  const buf = Buffer.from(a.data, "base64");
  return new NextResponse(new Uint8Array(buf), {
    headers: {
      "Content-Type": a.content_type ?? "application/octet-stream",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(a.filename)}`,
      "Content-Length": String(buf.length),
    },
  });
}

import { NextRequest, NextResponse } from "next/server";
import { ensureGuestUser, buildGuestCookie } from "@/lib/guest";

export async function POST(req: NextRequest) {
  try {
    const { userId, token, isNewCookie } = await ensureGuestUser();
    const response = NextResponse.json({ success: true, userId, existing: !isNewCookie });
    if (isNewCookie) {
      const cookieDef = buildGuestCookie(token);
      response.cookies.set(cookieDef.name, cookieDef.value, {
        httpOnly: cookieDef.httpOnly,
        secure: cookieDef.secure,
        sameSite: cookieDef.sameSite,
        maxAge: cookieDef.maxAge,
        path: cookieDef.path,
      });
    }
    return response;
  } catch (error) {
    console.error("Guest creation error:", error);
    return NextResponse.json({ error: "Failed to create guest session" }, { status: 500 });
  }
}

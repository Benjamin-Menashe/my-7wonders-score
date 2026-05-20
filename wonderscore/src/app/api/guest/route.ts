import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createGuestUser, buildGuestCookie, GUEST_TOKEN_COOKIE } from "@/lib/guest";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const existing = cookieStore.get(GUEST_TOKEN_COOKIE)?.value;

    if (existing) {
      return NextResponse.json({ success: true, existing: true });
    }

    const { user, token } = await createGuestUser();
    const response = NextResponse.json({ success: true, userId: user.id });
    const cookieDef = buildGuestCookie(token);
    response.cookies.set(cookieDef.name, cookieDef.value, {
      httpOnly: cookieDef.httpOnly,
      secure: cookieDef.secure,
      sameSite: cookieDef.sameSite,
      maxAge: cookieDef.maxAge,
      path: cookieDef.path,
    });
    return response;
  } catch (error) {
    console.error("Guest creation error:", error);
    return NextResponse.json({ error: "Failed to create guest session" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";

function isHttpsRequest(req: NextRequest): boolean {
  const forwardedProto = req.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  return req.nextUrl.protocol === "https:" || forwardedProto === "https";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const gatewayUrl =
      process.env.GATEWAY_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://gateway:8080";

    const res = await fetch(`${gatewayUrl.replace(/\/$/, "")}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return NextResponse.json(
        { message: data?.message || data?.error || "Login failed" },
        { status: res.status }
      );
    }

    const accessToken =
      data?.accessToken ??
      data?.token ??
      data?.data?.accessToken ??
      data?.data?.token;

    if (!accessToken) {
      return NextResponse.json(
        { message: "Access token missing in response" },
        { status: 401 }
      );
    }

    let user = data?.user ?? data?.data?.user ?? null;
    if (!user) {
      const userRes = await fetch(`${gatewayUrl.replace(/\/$/, "")}/api/user/me`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });
      if (userRes.ok) {
        user = await userRes.json().catch(() => null);
      }
    }

    const isHttps = isHttpsRequest(req);
    const response = NextResponse.json({ success: true, user }, { status: 200 });

    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: isHttps,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    console.error("Login route error:", err);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}
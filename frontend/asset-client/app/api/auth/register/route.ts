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

    const res = await fetch(`${gatewayUrl.replace(/\/$/, "")}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return NextResponse.json(
        { message: data?.message || data?.error || "Registration failed" },
        { status: res.status }
      );
    }

    const accessToken =
      data?.accessToken ?? data?.token ?? data?.data?.accessToken ?? data?.data?.token;

    if (!accessToken) {
      return NextResponse.json(
        { message: "Access token missing in response" },
        { status: 500 }
      );
    }

    const userRes = await fetch(`${gatewayUrl.replace(/\/$/, "")}/api/user/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (!userRes.ok) {
      return NextResponse.json(
        { message: "Failed to fetch user info" },
        { status: userRes.status }
      );
    }

    const user = await userRes.json();
    const isHttps = isHttpsRequest(req);

    const response = NextResponse.json(
      { success: true, user },
      { status: 200 }
    );

    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: isHttps,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}
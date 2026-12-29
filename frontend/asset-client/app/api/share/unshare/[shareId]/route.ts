import { API_BASE_URL } from "../../../../../lib/config";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import apiProxy from "@/lib/apiProxy";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ shareId: string }> }
) {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { shareId } = await context.params;

    if (!shareId) {
      return NextResponse.json(
        { error: "shareId is required" },
        { status: 400 }
      );
    }

    const backendResponse = await apiProxy(
      `${API_BASE_URL}/api/shares/unshare/${shareId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!backendResponse.ok) {
      const text = await backendResponse.text();
      return NextResponse.json(
        { error: "Failed to unshare asset", backend: text },
        { status: backendResponse.status }
      );
    }

    // 204 No Content یا بدنه خالی را به صورت ایمن بخوان
    let result: unknown = null;
    if (backendResponse.status !== 204) {
      const rawBody = await backendResponse.text();
      if (rawBody) {
        try {
          result = JSON.parse(rawBody);
        } catch {
          result = rawBody;
        }
      }
    }

    return NextResponse.json(
      { message: "Unshared successfully", data: result },
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: "Server error", detail: err?.message ?? "Unknown error" },
      { status: 500 }
    );
  }
}
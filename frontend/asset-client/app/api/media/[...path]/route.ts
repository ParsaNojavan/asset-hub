import { NextRequest, NextResponse } from "next/server";

const STORAGE_INTERNAL_URL = (
  process.env.STORAGE_INTERNAL_URL ||
  process.env.API_PREVIEW_URL ||
  "http://storage-service:8080"
).replace(/\/+$/, "");

function buildUpstreamUrl(segments: string[], search: string): string {
  const safePath = (segments || [])
    .filter(Boolean)
    .map((seg) => encodeURIComponent(decodeURIComponent(seg)))
    .join("/");
  return `${STORAGE_INTERNAL_URL}/${safePath}${search}`;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const search = req.nextUrl.search || "";
  const targetUrl = buildUpstreamUrl(path, search);

  const forwardHeaders: HeadersInit = {};
  const auth = req.headers.get("authorization");
  const range = req.headers.get("range");
  if (auth) forwardHeaders.authorization = auth;
  if (range) forwardHeaders.range = range;

  try {
    const upstream = await fetch(targetUrl, {
      headers: forwardHeaders,
      cache: "no-store",
    });

    const headers = new Headers();
    for (const key of [
      "content-type",
      "content-length",
      "content-range",
      "accept-ranges",
      "etag",
      "last-modified",
    ]) {
      const val = upstream.headers.get(key);
      if (val) headers.set(key, val);
    }
    headers.set(
      "cache-control",
      upstream.headers.get("cache-control") || "public, max-age=300"
    );

    return new NextResponse(upstream.body, {
      status: upstream.status,
      headers,
    });
  } catch (error) {
    console.error("[/api/media proxy error]", targetUrl, error);
    return NextResponse.json(
      { error: "Media upstream unavailable" },
      { status: 502 }
    );
  }
}
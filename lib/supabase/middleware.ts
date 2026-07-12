import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getEnv } from "@/lib/env";

export async function updateSession(request: NextRequest) {
  // Forward the pathname as a REQUEST header so Server Components can read it
  // via headers() — headers() only sees incoming request headers, not headers
  // set on the middleware's outgoing response.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  let response = NextResponse.next({ request: { headers: requestHeaders } });
  const { url, anonKey } = getEnv();
  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() { return request.cookies.getAll(); },
      setAll(toSet) {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        // Re-derive headers AFTER the cookie mutation so the forwarded request
        // carries the refreshed Cookie header (request.cookies.set mutates
        // request.headers in place). Reusing the pre-mutation snapshot would
        // forward stale cookies to this same request's Server Component render.
        const updatedHeaders = new Headers(request.headers);
        updatedHeaders.set("x-pathname", request.nextUrl.pathname);
        response = NextResponse.next({ request: { headers: updatedHeaders } });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

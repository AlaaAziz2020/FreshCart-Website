import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = await getToken({ req: request });

  // check if request is for auth pages
  const isAuthPage = ["/login", "/register", "/forget-pass"].includes(pathname);

  // if user is authenticated and on auth page → redirect to products
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/products", request.url));
  }

  // if user is NOT authenticated and trying to access protected page → redirect to login
  if (!token && !isAuthPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // allow access
  return NextResponse.next();
}

// apply middleware on specific routes
export const config = {
  matcher: ["/login", "/register", "/cart"],
};
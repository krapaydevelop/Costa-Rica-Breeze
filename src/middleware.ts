import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  assertSupabaseConfigured,
  getSupabaseUrl,
  getSupabaseAnonKey,
} from "@/lib/env";

const retiredPromoArtwork = new Set([
  "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-kampala.jpg",
  "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-kampala.webp",
  "/images/events/costa-rica-breeze-saturday-live-band-poster-kampala.jpg",
  "/images/events/costa-rica-breeze-saturday-live-band-poster-kampala.webp",
  "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.jpg",
  "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.webp",
  "/images/sauna/costa-rica-breeze-sauna-steam-offer-poster-makerere.jpg",
  "/images/sauna/costa-rica-breeze-sauna-steam-offer-poster-makerere.webp",
  "/images/car-wash/car-wash-services-bombo-road.png",
]);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (retiredPromoArtwork.has(pathname)) {
    return new NextResponse(null, { status: 410 });
  }
  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");
  if (!isAdminPage && !isAdminApi) return NextResponse.next();
  if (pathname === "/admin/login" || isAdminApi) return addAdminHeaders(NextResponse.next());

  // Session refresh needs a Supabase client; guard first so a missing env
  // throws the named error before any client is built.
  assertSupabaseConfigured("middleware");
  const response = NextResponse.next();
  const supabase = createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookieOptions: {
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    },
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return addAdminHeaders(NextResponse.redirect(url));
  }
  return addAdminHeaders(response);
}

function addAdminHeaders(response: NextResponse) {
  response.headers.set("Cache-Control", "no-store, private");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("X-Frame-Options", "DENY");
  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
    "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-kampala.jpg",
    "/images/events/costa-rica-breeze-bizzy-band-live-music-poster-kampala.webp",
    "/images/events/costa-rica-breeze-saturday-live-band-poster-kampala.jpg",
    "/images/events/costa-rica-breeze-saturday-live-band-poster-kampala.webp",
    "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.jpg",
    "/images/events/costa-rica-breeze-free-style-night-shirtless-boss-poster-kampala.webp",
    "/images/sauna/costa-rica-breeze-sauna-steam-offer-poster-makerere.jpg",
    "/images/sauna/costa-rica-breeze-sauna-steam-offer-poster-makerere.webp",
    "/images/car-wash/car-wash-services-bombo-road.png",
  ],
};

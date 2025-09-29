import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

async function verifyToken(token: string) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (e) {
    console.log(e);
  }
}

export default async function middleware(req: NextRequest) {
  const cookieStore = await cookies();
  const url = req.nextUrl;

  if (url.pathname.startsWith("/instructor")) {
    const token =
      cookieStore.get("jwt")?.value ||
      req.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    try {
      const decoded = await verifyToken(token);
      if (decoded?.role !== "instructor") {
        return NextResponse.json(
          { message: "Forbidden, you are not instructor" },
          { status: 403 }
        );
      }
    } catch (err) {
      console.log(err);
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
  }

  if (url.pathname.startsWith("/student")) {
    const token =
      cookieStore.get("jwt")?.value ||
      req.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    try {
      const decoded = await verifyToken(token);
      if (decoded?.role !== "student") {
        return NextResponse.json(
          { message: "Forbidden, you are not student" },
          { status: 403 }
        );
      }
    } catch (err) {
      console.log(err);
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/student/:path*", "/instructor/:path*"],
};

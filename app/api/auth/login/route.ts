import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { Role } from "@prisma/client";
import { clearSessionCookie, setSessionCookie, signSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  let user = await prisma.user.findUnique({ where: { email } });

  if (!user && email === (process.env.ADMIN_EMAIL || "admin@dangote.local")) {
    user = await prisma.user.create({
      data: {
        name: "Dangote Admin",
        email,
        passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD || "password123", 10),
        role: Role.ADMIN
      }
    });
  }

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    clearSessionCookie();
    return NextResponse.json({ error: "Invalid login details" }, { status: 401 });
  }

  const sessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  };

  setSessionCookie(signSession(sessionUser));
  return NextResponse.json({ user: sessionUser });
}

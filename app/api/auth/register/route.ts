import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { SupplierType } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { setSessionCookie, signSession } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, phone, password, supplierType, businessName, address, city, state } =
    body;

  if (!name || !email || !password || !address || !city || !state) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "Email already exists" }, { status: 409 });
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      passwordHash: await bcrypt.hash(password, 10),
      role: "SUPPLIER",
      profile: {
        create: {
          supplierType: (supplierType || "INDIVIDUAL") as SupplierType,
          businessName,
          address,
          city,
          state
        }
      }
    },
    select: { id: true, email: true, name: true, role: true }
  });

  setSessionCookie(signSession(user));
  return NextResponse.json({ user });
}

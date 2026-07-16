import { NextResponse } from "next/server";
import { ListingStatus, Role } from "@prisma/client";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  const listing = await prisma.wasteListing.findUnique({
    where: { id: params.id },
    include: {
      supplier: { select: { id: true, name: true, email: true, phone: true, profile: true } },
      images: true,
      aiVerification: true,
      payments: { orderBy: { createdAt: "desc" } }
    }
  });

  if (!listing || (user.role !== Role.ADMIN && listing.supplierId !== user.id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ listing });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const user = await requireUser();
  if (user.role !== Role.ADMIN) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { status, adminFeedback } = await request.json();
  const allowed = Object.values(ListingStatus);
  if (!allowed.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const listing = await prisma.wasteListing.update({
    where: { id: params.id },
    data: { status, adminFeedback },
    include: { supplier: true, images: true, aiVerification: true }
  });

  return NextResponse.json({ listing });
}

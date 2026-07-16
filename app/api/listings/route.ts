import { NextResponse } from "next/server";
import { ListingStatus, Role, WasteCategory } from "@prisma/client";
import { requireUser } from "@/lib/auth";
import { verifyWasteImage } from "@/lib/ai";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  const user = await requireUser();
  const listings = await prisma.wasteListing.findMany({
    where: user.role === Role.ADMIN ? {} : { supplierId: user.id },
    include: {
      supplier: { select: { name: true, email: true, phone: true } },
      images: true,
      aiVerification: true,
      payments: { orderBy: { createdAt: "desc" }, take: 1 }
    },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json({ listings });
}

export async function POST(request: Request) {
  const user = await requireUser();
  const data = await request.formData();

  const wasteType = String(data.get("wasteType") || "");
  const category = String(data.get("category") || "OTHER") as WasteCategory;
  const quantity = Number(data.get("quantity") || 0);
  const unit = String(data.get("unit") || "tonnes");
  const locationAddress = String(data.get("locationAddress") || "");
  const city = String(data.get("city") || "");
  const state = String(data.get("state") || "");
  const expectedPrice = data.get("expectedPrice")
    ? Number(data.get("expectedPrice"))
    : undefined;
  const availableDate = data.get("availableDate")
    ? new Date(String(data.get("availableDate")))
    : undefined;
  const notes = String(data.get("notes") || "");
  const image = data.get("image") as File | null;

  if (!wasteType || !quantity || !locationAddress || !city || !state || !image) {
    return NextResponse.json({ error: "Missing listing fields" }, { status: 400 });
  }

  const bytes = Buffer.from(await image.arrayBuffer());
  const imageUrl = `data:${image.type || "image/jpeg"};base64,${bytes.toString("base64")}`;

  const ai = await verifyWasteImage({
    wasteType,
    category,
    quantity,
    unit,
    notes,
    imageDataUrl: imageUrl
  });

  const listing = await prisma.wasteListing.create({
    data: {
      supplierId: user.id,
      wasteType,
      category,
      quantity,
      unit,
      locationAddress,
      city,
      state,
      expectedPrice,
      availableDate,
      notes,
      status: ListingStatus.AI_REVIEWED,
      images: { create: { imageUrl } },
      aiVerification: {
        create: {
          detectedWasteType: ai.detected_waste_type,
          matchesClaimedType: ai.matches_claimed_type,
          contaminationNotes: ai.contamination_notes,
          confidenceScore: ai.confidence_score,
          summary: ai.summary,
          rawResponse: ai
        }
      }
    },
    include: { images: true, aiVerification: true }
  });

  return NextResponse.json({ listing }, { status: 201 });
}

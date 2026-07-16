import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const user = await requireUser();
  const { listingId } = await request.json();
  const amountKobo = Number(process.env.PAYSTACK_INSPECTION_FEE_KOBO || 50000);
  const reference = `AFV-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const listing = listingId
    ? await prisma.wasteListing.findFirst({ where: { id: listingId, supplierId: user.id } })
    : null;

  if (listingId && !listing) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  const payment = await prisma.payment.create({
    data: {
      userId: user.id,
      listingId,
      reference,
      amountKobo,
      purpose: "Waste pickup verification fee"
    }
  });

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json({
      payment,
      authorizationUrl: `/supplier/listings/${listingId || ""}?reference=${reference}&demo_payment=1`
    });
  }

  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: user.email,
      amount: amountKobo,
      reference,
      callback_url: `${process.env.APP_URL || "http://localhost:3000"}/payment/verify?reference=${reference}`,
      metadata: {
        userId: user.id,
        listingId,
        purpose: "Waste pickup verification fee"
      }
    })
  });

  const json = await response.json();
  if (!response.ok || !json.status) {
    return NextResponse.json({ error: json.message || "Paystack failed" }, { status: 400 });
  }

  await prisma.payment.update({
    where: { id: payment.id },
    data: { paystackUrl: json.data.authorization_url, metadata: json.data }
  });

  return NextResponse.json({
    payment,
    authorizationUrl: json.data.authorization_url,
    accessCode: json.data.access_code,
    publicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY
  });
}

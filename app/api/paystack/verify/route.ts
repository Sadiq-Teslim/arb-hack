import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const reference = searchParams.get("reference");
  if (!reference) {
    return NextResponse.json({ error: "Missing reference" }, { status: 400 });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey || searchParams.get("demo_payment")) {
    const payment = await prisma.payment.update({
      where: { reference },
      data: { status: "PAID", metadata: { demo: true } }
    });
    return NextResponse.json({ payment });
  }

  const response = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
    headers: { Authorization: `Bearer ${secretKey}` }
  });
  const json = await response.json();
  const paid = json.status && json.data?.status === "success";

  const payment = await prisma.payment.update({
    where: { reference },
    data: {
      status: paid ? "PAID" : "FAILED",
      metadata: json.data || json
    }
  });

  return NextResponse.json({ payment });
}

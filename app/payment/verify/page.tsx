import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function PaymentVerify({
  searchParams
}: {
  searchParams: { reference?: string };
}) {
  const reference = searchParams.reference;
  let status = "missing";

  if (reference) {
    const base = process.env.APP_URL || "http://localhost:3000";
    await fetch(`${base}/api/paystack/verify?reference=${reference}`, { cache: "no-store" });
    const payment = await prisma.payment.findUnique({ where: { reference } });
    status = payment?.status || "unknown";
  }

  return (
    <main className="auth-page">
      <section className="panel auth-card animate-in">
        <span className="eyebrow">Payment status</span>
        <h1>{status === "PAID" ? "Payment confirmed" : "Payment checked"}</h1>
        <p className="muted">
          Reference: {reference || "No reference supplied"}. Current status: {status}.
        </p>
        <Link className="btn btn-primary" href="/supplier/dashboard">
          Back to dashboard
        </Link>
      </section>
    </main>
  );
}

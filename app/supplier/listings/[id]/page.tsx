import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { AppShell } from "@/components/AppShell";
import { PaystackButton } from "@/components/PaystackButton";
import { StatusBadge } from "@/components/StatusBadge";
import { getSessionUser } from "@/lib/auth";
import { money, title } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function SupplierListingDetail({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role === Role.ADMIN) redirect(`/admin/listings/${params.id}`);

  const listing = await prisma.wasteListing.findFirst({
    where: { id: params.id, supplierId: user.id },
    include: { images: true, aiVerification: true, payments: { orderBy: { createdAt: "desc" } } }
  });
  if (!listing) redirect("/supplier/dashboard");

  const paid = listing.payments.some((payment) => payment.status === "PAID");
  const image = listing.images[0]?.imageUrl;

  return (
    <AppShell role={user.role}>
      <div className="topbar">
        <div className="page-title">
          <p className="muted">{title(listing.category)}</p>
          <h1>{listing.wasteType}</h1>
        </div>
        <StatusBadge status={listing.status} />
      </div>

      <section className="detail-grid">
        <div className="panel">
          <div className="image-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {image ? <img alt={listing.wasteType} src={image} /> : "No image"}
          </div>
          <h3>Listing details</h3>
          <p className="muted">{listing.notes || "No extra notes supplied."}</p>
          <div className="cards" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
            <div className="card">
              <span className="muted">Quantity</span>
              <h3>
                {listing.quantity} {listing.unit}
              </h3>
            </div>
            <div className="card">
              <span className="muted">Location</span>
              <h3>{listing.city}, {listing.state}</h3>
            </div>
            <div className="card">
              <span className="muted">Expected price</span>
              <h3>{money(listing.expectedPrice)}</h3>
            </div>
          </div>
        </div>

        <aside style={{ display: "grid", gap: 18 }}>
          <div className="panel">
            <h3>Material review</h3>
            {listing.aiVerification ? (
              <>
                <div className="stat">
                  <span>Confidence</span>
                  <strong>{listing.aiVerification.confidenceScore}%</strong>
                </div>
                <p>
                  <strong>Detected:</strong> {listing.aiVerification.detectedWasteType}
                </p>
                <p>
                  <strong>Match:</strong>{" "}
                  {listing.aiVerification.matchesClaimedType ? "Likely yes" : "Needs review"}
                </p>
                <p className="muted">{listing.aiVerification.contaminationNotes}</p>
                <p>{listing.aiVerification.summary}</p>
              </>
            ) : (
              <p className="muted">Material review has not run yet.</p>
            )}
          </div>
          <div className="panel">
            <h3>Pickup readiness</h3>
            <p className="muted">
              Complete the readiness payment before pickup scheduling. Status: {paid ? "Paid" : "Unpaid"}.
            </p>
            {paid ? <span className="badge">Payment confirmed</span> : <PaystackButton listingId={listing.id} />}
          </div>
          {listing.adminFeedback ? (
            <div className="panel">
              <h3>Admin feedback</h3>
              <p className="muted">{listing.adminFeedback}</p>
            </div>
          ) : null}
        </aside>
      </section>
    </AppShell>
  );
}

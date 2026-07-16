import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { AdminActions } from "@/components/AdminActions";
import { AppShell } from "@/components/AppShell";
import { StatusBadge } from "@/components/StatusBadge";
import { getSessionUser } from "@/lib/auth";
import { money, title } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminListingDetail({ params }: { params: { id: string } }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== Role.ADMIN) redirect("/supplier/dashboard");

  const listing = await prisma.wasteListing.findUnique({
    where: { id: params.id },
    include: {
      supplier: { include: { profile: true } },
      images: true,
      aiVerification: true,
      payments: { orderBy: { createdAt: "desc" } }
    }
  });
  if (!listing) redirect("/admin/dashboard");

  const image = listing.images[0]?.imageUrl;
  const paid = listing.payments.some((payment) => payment.status === "PAID");

  return (
    <AppShell role={user.role}>
      <div className="topbar">
        <div className="page-title">
          <p className="muted">
            {listing.supplier.name} · {title(listing.category)}
          </p>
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
          <h3>Waste details</h3>
          <p className="muted">{listing.notes || "No notes supplied."}</p>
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
            <h3>Supplier</h3>
            <p>{listing.supplier.name}</p>
            <p className="muted">{listing.supplier.email}</p>
            <p className="muted">{listing.supplier.phone || "No phone"}</p>
            <p className="muted">
              {listing.supplier.profile?.address}, {listing.supplier.profile?.city},{" "}
              {listing.supplier.profile?.state}
            </p>
            <span className={paid ? "badge" : "badge warn"}>
              {paid ? "Readiness payment complete" : "Readiness payment pending"}
            </span>
          </div>
          <AdminActions listingId={listing.id} />
        </aside>
      </section>
    </AppShell>
  );
}

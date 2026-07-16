import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AiVisionRecognitionIcon,
  Camera01Icon,
  ChartLineData01Icon,
  PlusSignIcon,
  Recycle01Icon
} from "@hugeicons/core-free-icons";
import { Role } from "@prisma/client";
import { AppShell } from "@/components/AppShell";
import { Icon } from "@/components/Icon";
import { StatusBadge } from "@/components/StatusBadge";
import { getSessionUser } from "@/lib/auth";
import { money, title } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function SupplierDashboard() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role === Role.ADMIN) redirect("/admin/dashboard");

  const listings = await prisma.wasteListing.findMany({
    where: { supplierId: user.id },
    include: { aiVerification: true, payments: { orderBy: { createdAt: "desc" }, take: 1 } },
    orderBy: { createdAt: "desc" }
  });

  const totalTonnes = listings.reduce((sum, listing) => {
    return listing.unit === "tonnes" ? sum + listing.quantity : sum;
  }, 0);

  return (
    <AppShell role={user.role}>
      <div className="topbar">
        <div className="page-title">
          <p className="muted">Supplier workspace</p>
          <h1>Hello, {user.name.split(" ")[0]}</h1>
        </div>
        <Link className="btn btn-primary" href="/supplier/listings/new">
          <Icon icon={PlusSignIcon} /> New listing
        </Link>
      </div>

      <section className="stat-grid">
        <div className="stat">
          <span>Total listings</span>
          <strong>{listings.length}</strong>
        </div>
        <div className="stat">
          <span>Verified/scheduled</span>
          <strong>{listings.filter((item) => ["VERIFIED", "SCHEDULED"].includes(item.status)).length}</strong>
        </div>
        <div className="stat">
          <span>Checked</span>
          <strong>{listings.filter((item) => item.aiVerification).length}</strong>
        </div>
        <div className="stat">
          <span>Tonnes listed</span>
          <strong>{totalTonnes.toFixed(1)}</strong>
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <Icon icon={ChartLineData01Icon} size={18} /> Waste submissions
            </span>
            <h2>Your listings</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Waste</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Review</th>
                <th>Price</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => (
                <tr key={listing.id}>
                  <td>{listing.wasteType}</td>
                  <td>{title(listing.category)}</td>
                  <td>
                    {listing.quantity} {listing.unit}
                  </td>
                  <td>
                    {listing.aiVerification ? (
                      <span className="badge">
                        <Icon icon={AiVisionRecognitionIcon} size={14} />{" "}
                        {listing.aiVerification.confidenceScore}%
                      </span>
                    ) : (
                      <span className="badge warn">Pending</span>
                    )}
                  </td>
                  <td>{money(listing.expectedPrice)}</td>
                  <td>
                    <StatusBadge status={listing.status} />
                  </td>
                  <td>
                    <Link className="btn btn-soft" href={`/supplier/listings/${listing.id}`}>
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {!listings.length ? (
                <tr>
                  <td colSpan={7}>
                    <div className="card">
                      <Icon icon={Recycle01Icon} />
                      <h3>No waste listed yet</h3>
                      <p className="muted">Create your first listing and add photos for material review.</p>
                    </div>
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}

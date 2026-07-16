import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AiVisionRecognitionIcon,
  ChartLineData01Icon,
  Recycle01Icon,
  TruckIcon,
  UserMultipleIcon
} from "@hugeicons/core-free-icons";
import { Role } from "@prisma/client";
import { AppShell } from "@/components/AppShell";
import { Icon } from "@/components/Icon";
import { StatusBadge } from "@/components/StatusBadge";
import { getSessionUser } from "@/lib/auth";
import { money, title } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role !== Role.ADMIN) redirect("/supplier/dashboard");

  const listings = await prisma.wasteListing.findMany({
    include: {
      supplier: { select: { name: true, email: true, phone: true } },
      aiVerification: true,
      payments: { orderBy: { createdAt: "desc" }, take: 1 }
    },
    orderBy: { createdAt: "desc" }
  });
  const suppliers = await prisma.user.count({ where: { role: Role.SUPPLIER } });

  return (
    <AppShell role={user.role}>
      <div className="topbar">
        <div className="page-title">
          <p className="muted">Operations review console</p>
          <h1>Verified waste intake</h1>
        </div>
      </div>

      <section className="stat-grid">
        <div className="stat">
          <span>Submissions</span>
          <strong>{listings.length}</strong>
        </div>
        <div className="stat">
          <span>Suppliers</span>
          <strong>{suppliers}</strong>
        </div>
        <div className="stat">
          <span>Scheduled</span>
          <strong>{listings.filter((item) => item.status === "SCHEDULED").length}</strong>
        </div>
        <div className="stat">
          <span>Ready payments</span>
          <strong>{listings.filter((item) => item.payments.some((payment) => payment.status === "PAID")).length}</strong>
        </div>
      </section>

      <section className="panel">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <Icon icon={ChartLineData01Icon} size={18} /> Verified sourcing queue
            </span>
            <h2>All waste listings</h2>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Supplier</th>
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
                  <td>{listing.supplier.name}</td>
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
                    <Link className="btn btn-soft" href={`/admin/listings/${listing.id}`}>
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
              {!listings.length ? (
                <tr>
                  <td colSpan={8}>
                    <div className="card">
                      <Icon icon={Recycle01Icon} />
                      <h3>No submissions yet</h3>
                      <p className="muted">Supplier waste listings will appear here.</p>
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

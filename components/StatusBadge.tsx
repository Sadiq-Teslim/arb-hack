import { ListingStatus } from "@prisma/client";

const statusLabels: Record<ListingStatus, string> = {
  PENDING: "Submitted",
  AI_REVIEWED: "Checked",
  VERIFIED: "Verified",
  REJECTED: "Needs changes",
  SCHEDULED: "Pickup scheduled",
  COLLECTED: "Collected"
};

export function StatusBadge({ status }: { status: ListingStatus }) {
  const danger = status === "REJECTED";
  const warn = status === "PENDING" || status === "AI_REVIEWED";
  return <span className={`badge ${danger ? "danger" : warn ? "warn" : ""}`}>{statusLabels[status]}</span>;
}

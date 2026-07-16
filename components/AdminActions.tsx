"use client";

import { ListingStatus } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminActions({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState("");

  async function update(status: ListingStatus) {
    setLoading(status);
    await fetch(`/api/listings/${listingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, adminFeedback: feedback })
    });
    setLoading("");
    router.refresh();
  }

  return (
    <div className="panel">
      <h3>Review decision</h3>
      <div className="field">
        <label>Feedback</label>
        <textarea
          value={feedback}
          onChange={(event) => setFeedback(event.target.value)}
          placeholder="Reason, inspection note, or pickup instruction"
        />
      </div>
      <div className="hero-actions" style={{ marginTop: 14 }}>
        <button className="btn btn-green" onClick={() => update("VERIFIED")} type="button">
          {loading === "VERIFIED" ? "Saving..." : "Verify"}
        </button>
        <button className="btn btn-soft" onClick={() => update("SCHEDULED")} type="button">
          {loading === "SCHEDULED" ? "Saving..." : "Schedule pickup"}
        </button>
        <button className="btn btn-soft" onClick={() => update("COLLECTED")} type="button">
          {loading === "COLLECTED" ? "Saving..." : "Collected"}
        </button>
        <button className="btn btn-soft" onClick={() => update("REJECTED")} type="button">
          {loading === "REJECTED" ? "Saving..." : "Reject"}
        </button>
      </div>
    </div>
  );
}

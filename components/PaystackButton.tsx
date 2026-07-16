"use client";

import { useState } from "react";

export function PaystackButton({ listingId }: { listingId: string }) {
  const [loading, setLoading] = useState(false);

  async function pay() {
    setLoading(true);
    const response = await fetch("/api/paystack/initialize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ listingId })
    });
    const data = await response.json();
    setLoading(false);
    if (data.authorizationUrl) {
      window.location.href = data.authorizationUrl;
    }
  }

  return (
    <button className="btn btn-green" disabled={loading} onClick={pay} type="button">
      {loading ? "Opening secure payment..." : "Pay readiness fee"}
    </button>
  );
}

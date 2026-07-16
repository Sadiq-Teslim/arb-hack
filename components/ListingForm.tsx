"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ListingForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/listings", { method: "POST", body: form });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || "Could not create listing");
      return;
    }
    router.push(`/supplier/listings/${data.listing.id}`);
    router.refresh();
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <div className="field">
        <label>Waste type</label>
        <input name="wasteType" placeholder="Palm kernel shells" required />
      </div>
      <div className="field">
        <label>Category</label>
        <select name="category" required>
          <option value="AGRO_WASTE">Agro-waste</option>
          <option value="ANIMAL_WASTE">Animal waste</option>
          <option value="MINERAL_WASTE">Mineral waste</option>
          <option value="INDUSTRIAL_WASTE">Industrial waste</option>
          <option value="TYRE_PLASTIC_RDF">Tyre / plastic / RDF</option>
          <option value="OTHER">Other</option>
        </select>
      </div>
      <div className="field">
        <label>Quantity</label>
        <input name="quantity" min="0" step="0.01" type="number" required />
      </div>
      <div className="field">
        <label>Unit</label>
        <select name="unit">
          <option>tonnes</option>
          <option>kg</option>
          <option>bags</option>
          <option>truckloads</option>
        </select>
      </div>
      <div className="field full">
        <label>Waste location</label>
        <input name="locationAddress" placeholder="Exact pickup address" required />
      </div>
      <div className="field">
        <label>City</label>
        <input name="city" required />
      </div>
      <div className="field">
        <label>State</label>
        <input name="state" required />
      </div>
      <div className="field">
        <label>Expected price (NGN)</label>
        <input name="expectedPrice" min="0" step="1" type="number" />
      </div>
      <div className="field">
        <label>Available date</label>
        <input name="availableDate" type="date" />
      </div>
      <div className="field full">
        <label>Photo evidence</label>
        <input accept="image/*" name="image" type="file" required />
      </div>
      <div className="field full">
        <label>Notes</label>
        <textarea name="notes" placeholder="Dry stockpile, bagged, near main road..." />
      </div>
      {error ? <p className="muted field full">{error}</p> : null}
      <button className="btn btn-primary field full" disabled={loading} type="submit">
        {loading ? "Checking material..." : "Submit for review"}
      </button>
    </form>
  );
}

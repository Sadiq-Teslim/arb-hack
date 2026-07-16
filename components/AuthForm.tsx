"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PasswordInput } from "@/components/PasswordInput";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password")
      })
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || "Login failed");
      return;
    }
    router.push(data.user.role === "ADMIN" ? "/admin/dashboard" : "/supplier/dashboard");
    router.refresh();
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <div className="field full">
        <label>Email</label>
        <input name="email" type="email" placeholder="you@company.com" required />
      </div>
      <div className="field full">
        <label>Password</label>
        <PasswordInput />
      </div>
      {error ? <p className="muted field full">{error}</p> : null}
      <button className="btn btn-primary field full" disabled={loading} type="submit">
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries()))
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || "Registration failed");
      return;
    }
    router.push("/supplier/dashboard");
    router.refresh();
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <div className="field">
        <label>Name</label>
        <input name="name" required />
      </div>
      <div className="field">
        <label>Email</label>
        <input name="email" type="email" required />
      </div>
      <div className="field">
        <label>Phone</label>
        <input name="phone" />
      </div>
      <div className="field">
        <label>Password</label>
        <PasswordInput />
      </div>
      <div className="field">
        <label>Supplier type</label>
        <select name="supplierType">
          <option value="INDIVIDUAL">Individual</option>
          <option value="BUSINESS">Business</option>
          <option value="FARM">Farm</option>
          <option value="FACTORY">Factory</option>
          <option value="RECYCLER">Recycler</option>
          <option value="ABATTOIR">Abattoir</option>
          <option value="OTHER">Other</option>
        </select>
      </div>
      <div className="field">
        <label>Business name</label>
        <input name="businessName" />
      </div>
      <div className="field full">
        <label>Address</label>
        <input name="address" required />
      </div>
      <div className="field">
        <label>City</label>
        <input name="city" required />
      </div>
      <div className="field">
        <label>State</label>
        <input name="state" required />
      </div>
      {error ? <p className="muted field full">{error}</p> : null}
      <button className="btn btn-primary field full" disabled={loading} type="submit">
        {loading ? "Creating account..." : "Create supplier account"}
      </button>
    </form>
  );
}

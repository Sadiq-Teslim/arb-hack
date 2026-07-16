import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { AppShell } from "@/components/AppShell";
import { ListingForm } from "@/components/ListingForm";
import { getSessionUser } from "@/lib/auth";

export default async function NewListingPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.role === Role.ADMIN) redirect("/admin/dashboard");

  return (
    <AppShell role={user.role}>
      <div className="topbar">
        <div className="page-title">
          <p className="muted">Material evidence review</p>
          <h1>Submit available waste</h1>
        </div>
      </div>
      <section className="panel">
        <ListingForm />
      </section>
    </AppShell>
  );
}

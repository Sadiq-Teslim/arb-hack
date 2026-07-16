import Link from "next/link";
import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { LoginForm } from "@/components/AuthForm";
import { Brand } from "@/components/AppShell";
import { getSessionUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect(user.role === Role.ADMIN ? "/admin/dashboard" : "/supplier/dashboard");

  return (
    <main className="auth-page">
      <section className="panel auth-card animate-in">
        <Brand />
        <h1>Welcome back</h1>
        <p className="muted">
          Access your supplier workspace or operations review console.
        </p>
        <LoginForm />
        <p className="muted">
          No account? <Link href="/signup">Create supplier account</Link>
        </p>
      </section>
    </main>
  );
}

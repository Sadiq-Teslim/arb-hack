import Link from "next/link";
import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { RegisterForm } from "@/components/AuthForm";
import { Brand } from "@/components/AppShell";
import { getSessionUser } from "@/lib/auth";

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect(user.role === Role.ADMIN ? "/admin/dashboard" : "/supplier/dashboard");

  return (
    <main className="auth-page">
      <section className="panel auth-card animate-in">
        <Brand />
        <h1>Create supplier account</h1>
        <p className="muted">Join the verified supply network and list recoverable waste materials.</p>
        <RegisterForm />
        <p className="muted">
          Already registered? <Link href="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}

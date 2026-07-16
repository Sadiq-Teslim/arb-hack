import Link from "next/link";
import Image from "next/image";
import {
  DashboardSquare01Icon,
  Factory01Icon,
  Home01Icon,
  Logout03Icon,
  PlusSignIcon,
  TruckIcon
} from "@hugeicons/core-free-icons";
import { Role } from "@prisma/client";
import { Icon } from "@/components/Icon";
import { LogoutButton } from "@/components/LogoutButton";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link className="brand" href="/" style={{ color: light ? "white" : undefined }}>
      <span className="brand-mark">
        <Image alt="CircuFuel logo" src="/circufuel-logo.svg" width={30} height={30} priority />
      </span>
      <span>CircuFuel</span>
    </Link>
  );
}

export function AppShell({
  role,
  children
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const base = role === "ADMIN" ? "/admin/dashboard" : "/supplier/dashboard";
  return (
    <div className="app-frame">
      <div className="mobile-bar">
        <Brand light />
        <LogoutButton />
      </div>
      <aside className="sidebar">
        <Brand light />
        <nav className="side-links">
          <Link className="side-link active" href={base}>
            <Icon icon={DashboardSquare01Icon} /> Dashboard
          </Link>
          {role === "SUPPLIER" ? (
            <Link className="side-link" href="/supplier/listings/new">
              <Icon icon={PlusSignIcon} /> New listing
            </Link>
          ) : null}
          <Link className="side-link" href="/">
            <Icon icon={Home01Icon} /> Landing
          </Link>
          <span className="side-link">
            <Icon icon={Factory01Icon} /> Dangote AFR
          </span>
          <span className="side-link">
            <Icon icon={TruckIcon} /> Pickups
          </span>
          <span className="side-link">
            <Icon icon={Logout03Icon} /> <LogoutButton />
          </span>
        </nav>
      </aside>
      <main className="main animate-in">{children}</main>
    </div>
  );
}

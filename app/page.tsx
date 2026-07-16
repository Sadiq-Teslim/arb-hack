import Link from "next/link";
import {
  AiBrain03Icon,
  AiVisionRecognitionIcon,
  Camera01Icon,
  ChartLineData01Icon,
  CheckmarkCircle02Icon,
  Database01Icon,
  Recycle01Icon,
  TruckIcon,
  Wallet01Icon
} from "@hugeicons/core-free-icons";
import { Brand } from "@/components/AppShell";
import { Icon } from "@/components/Icon";

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="shell nav-inner">
          <Brand />
          <nav className="nav-links">
            <Link className="btn btn-soft" href="/login">
              Login
            </Link>
            <Link className="btn btn-primary" href="/signup">
              Start
            </Link>
          </nav>
        </div>
      </header>

      <main className="shell">
        <section className="hero">
          <div className="animate-in">
            <span className="eyebrow">
              <Icon icon={AiVisionRecognitionIcon} size={18} /> Verified waste sourcing
            </span>
            <h1>Reliable waste supply for cleaner cement production.</h1>
            <p>
              CircuFuel helps waste owners list available materials, prove supply quality,
              and move approved resources into Dangote Cement’s alternative fuel pipeline.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/signup">
                Create supplier account
              </Link>
              <Link className="btn btn-soft" href="/login">
                Open dashboard
              </Link>
            </div>
          </div>

          <div className="dashboard-preview animate-in">
            <div className="preview-window">
              <div className="preview-top">
                <strong>Alternative fuel intake</strong>
                <span className="badge">Ready for review</span>
              </div>
              <div className="preview-grid">
                <div className="mini-card accent">
                  <Icon icon={Recycle01Icon} />
                  <strong>566kt</strong>
                  <span>recoverable resources tracked</span>
                </div>
                <div className="mini-card">
                  <Icon icon={Camera01Icon} />
                  <strong>Proof</strong>
                  <span>photo-backed material checks</span>
                </div>
                <div className="mini-card">
                  <Icon icon={TruckIcon} />
                  <strong>Route</strong>
                  <span>Suppliers to pickup teams</span>
                </div>
                <div className="mini-card">
                  <Icon icon={Wallet01Icon} />
                  <strong>Pay</strong>
                  <span>secure pickup readiness</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="dashboard">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <Icon icon={ChartLineData01Icon} size={18} /> Built for fast intake
              </span>
              <h2>From waste listing to pickup decision.</h2>
            </div>
            <p className="muted">
              Suppliers share what they have, CircuFuel checks the evidence, and operations teams
              move the best listings forward.
            </p>
          </div>
          <div className="cards">
            <article className="card">
              <Icon icon={Database01Icon} />
              <h3>Supplier network</h3>
              <p className="muted">Capture trusted sources, locations, material types, volume and value.</p>
            </article>
            <article className="card">
              <Icon icon={AiBrain03Icon} />
              <h3>Evidence review</h3>
              <p className="muted">Photo-backed checks help flag material fit before teams travel.</p>
            </article>
            <article className="card">
              <Icon icon={CheckmarkCircle02Icon} />
              <h3>Pickup decisions</h3>
              <p className="muted">Move each listing from review to approval, scheduling and collection.</p>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import {
  AiVisionRecognitionIcon,
  ArrowRight02Icon,
  Camera01Icon,
  CheckmarkCircle02Icon,
  Factory01Icon,
  Leaf01Icon,
  Location01Icon,
  Recycle01Icon,
  Search01Icon,
  TruckIcon,
  Wallet01Icon
} from "@hugeicons/core-free-icons";
import { Brand } from "@/components/AppShell";
import { Icon } from "@/components/Icon";

const materialStreams = [
  "Agro residues",
  "Tyres and RDF",
  "Mineral by-products",
  "Animal waste",
  "Industrial waste"
];

const workflow = [
  {
    icon: Search01Icon,
    title: "List available material",
    copy: "Suppliers submit quantity, location, category, photos and availability in minutes."
  },
  {
    icon: Camera01Icon,
    title: "Review evidence",
    copy: "CircuFuel checks material evidence and highlights fit, confidence and visible concerns."
  },
  {
    icon: TruckIcon,
    title: "Move to pickup",
    copy: "Operations teams approve, schedule and track listings through collection."
  }
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="shell nav-inner">
          <Brand />
          <nav className="nav-links">
            <a href="#how" className="nav-text">
              How it works
            </a>
            <a href="#materials" className="nav-text">
              Materials
            </a>
            <Link className="btn btn-soft" href="/login">
              Login
            </Link>
            <Link className="btn btn-primary" href="/signup">
              Start
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="shell hero-grid">
            <div className="hero-copy animate-in">
              <span className="eyebrow">
                <Icon icon={AiVisionRecognitionIcon} size={18} /> Verified waste sourcing
              </span>
              <h1>Reliable alternative fuel supply, without the sourcing chaos.</h1>
              <p>
                CircuFuel helps Dangote Cement discover verified waste streams, review
                supplier evidence, and move approved materials into the pickup queue.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="/signup">
                  List a material <Icon icon={ArrowRight02Icon} size={18} />
                </Link>
                <Link className="btn btn-soft" href="/login">
                  Open review console
                </Link>
              </div>
              <div className="hero-metrics" aria-label="CircuFuel platform highlights">
                <div>
                  <strong>5</strong>
                  <span>material streams</span>
                </div>
                <div>
                  <strong>24h</strong>
                  <span>faster source visibility</span>
                </div>
                <div>
                  <strong>1</strong>
                  <span>verified intake workflow</span>
                </div>
              </div>
            </div>

            <div className="hero-visual animate-in">
              <Image
                src="/circufuel-hero.png"
                alt="Organized alternative fuel materials near a cement plant"
                width={1792}
                height={1024}
                priority
              />
              <div className="hero-float hero-float-top">
                <span className="badge">Material checked</span>
                <strong>86% confidence</strong>
              </div>
              <div className="hero-float hero-float-bottom">
                <Icon icon={TruckIcon} />
                <div>
                  <strong>Pickup ready</strong>
                  <span>Ogun supplier yard</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ticker-band">
          <div className="shell ticker-row">
            {materialStreams.map((item) => (
              <span key={item}>
                <Icon icon={Recycle01Icon} size={18} /> {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section shell" id="how">
          <div className="section-head wide">
            <div>
              <span className="eyebrow">
                <Icon icon={CheckmarkCircle02Icon} size={18} /> Built for field reality
              </span>
              <h2>One clean path from scattered waste to usable kiln supply.</h2>
            </div>
            <p className="muted">
              CircuFuel gives suppliers a simple front door and gives operations teams a
              clear queue of materials worth inspecting.
            </p>
          </div>
          <div className="workflow-grid">
            {workflow.map((item, index) => (
              <article className="workflow-card" key={item.title}>
                <span className="step-count">0{index + 1}</span>
                <Icon icon={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="proof-section">
          <div className="shell proof-grid">
            <div className="proof-panel">
              <span className="eyebrow">
                <Icon icon={Factory01Icon} size={18} /> Operations console
              </span>
              <h2>Every listing arrives with the context teams need.</h2>
              <p>
                See supplier details, quantity, location, price expectation, material
                category, readiness payment and review status from one focused workspace.
              </p>
              <div className="console-card">
                <div className="console-head">
                  <strong>Verified intake queue</strong>
                  <span className="badge">Live review</span>
                </div>
                <div className="console-row">
                  <span>Palm kernel shells</span>
                  <strong>18 tonnes</strong>
                  <em>Checked</em>
                </div>
                <div className="console-row">
                  <span>Dried poultry litter</span>
                  <strong>5 tonnes</strong>
                  <em>Review</em>
                </div>
                <div className="console-row">
                  <span>Fly ash</span>
                  <strong>32 tonnes</strong>
                  <em>Scheduled</em>
                </div>
              </div>
            </div>
            <div className="insight-stack">
              <article>
                <Icon icon={Location01Icon} />
                <h3>Source by location</h3>
                <p>Prioritize nearby suppliers and reduce empty trips before dispatch.</p>
              </article>
              <article>
                <Icon icon={Wallet01Icon} />
                <h3>Confirm readiness</h3>
                <p>Keep commercial intent visible before teams commit pickup effort.</p>
              </article>
              <article>
                <Icon icon={Leaf01Icon} />
                <h3>Scale circular supply</h3>
                <p>Turn informal waste availability into a repeatable sourcing channel.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section shell" id="materials">
          <div className="section-head">
            <div>
              <span className="eyebrow">
                <Icon icon={Recycle01Icon} size={18} /> Material streams
              </span>
              <h2>Designed for the fuels and by-products cement teams already evaluate.</h2>
            </div>
          </div>
          <div className="material-grid">
            {[
              ["Agro-waste", "Palm kernel shells, rice husks, sawdust and nut shells."],
              ["Animal waste", "Dried poultry litter, bone meal and approved organic residues."],
              ["Mineral waste", "Fly ash, pozzolanic sand and process by-products."],
              ["Industrial waste", "Paper, plastics, oils and controlled commercial residues."]
            ].map(([title, copy]) => (
              <article className="material-card" key={title}>
                <Icon icon={Recycle01Icon} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <div className="shell cta-inner">
            <div>
              <span className="eyebrow">CircuFuel for alternative fuel sourcing</span>
              <h2>Bring verified waste supply into one dependable workflow.</h2>
            </div>
            <div className="hero-actions">
              <Link className="btn btn-green" href="/signup">
                Create supplier account
              </Link>
              <Link className="btn btn-soft" href="/login">
                Review listings
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import Link from "next/link";
import TopNav from "@/components/TopNav";
import Shot from "@/components/Shot";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";
import LoadFigure from "@/components/LoadFigure";
import "./bold.css";

const numbers = [
  ["1,752", "req/s at 100 concurrent users"],
  ["58.8%", "recall on 22 apps"],
  ["3,058", "tests passing"],
  ["6", "merged upstream"],
];

export default function Bold() {
  return <>
    <TopNav />
    <main className="b">
      <header id="hero" className="b-hero">
        <div className="b-wrap">
          <p className="b-status"><span className="b-dot" aria-hidden="true" />Available now · Cairo · UTC+2</p>
          <h1 className="b-name">Ahmed Mahmoud Abbas</h1>
          <p className="b-claim">I build systems that <em>ship.</em></p>
          <p className="b-ident">Recent computer science graduate, June 2026. Looking for junior backend, DevOps, QA and AI automation roles, in Egypt, the Gulf or remote.</p>
          <nav className="b-cta" aria-label="Introduction">
            <a className="b-btn" href="/Ahmed_Mahmoud_Abbas_CV.pdf" download>Download CV <span>PDF · 118 KB</span></a>
            <a href="#projects">Read the work</a>
            <a href="https://github.com/ahmed-145">GitHub</a>
            <a href="mailto:ahmedabbass871@gmail.com">Email</a>
          </nav>
          <dl className="b-numbers">
            {numbers.map(([value, label]) => <div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}
          </dl>
        </div>
        <figure className="b-strip">
          <Shot layout="boldHero" name="hero-dashboard" width={1100} height={465} priority alt="Grafana dashboard from the URL shortener showing 20,000 links stored and the URL creation rate under load" />
          <figcaption><span>Grafana from the DEPI URL shortener</span> 20,000 links in · 100 concurrent users, P95 68 ms</figcaption>
        </figure>
      </header>

      <section id="projects" className="b-work">
        <div className="b-wrap">
          <h2 className="b-h2"><span>01</span>Selected work</h2>

          <article className="b-exhibit">
            <p className="b-num">01</p>
            <div className="b-copy">
              <p className="b-kicker">oncall-triage-agent</p>
              <p className="b-meta">Personal project · Python, FastAPI, LangGraph, MCP, Prometheus</p>
              <h3>A Kubernetes incident triage agent that ranks likely causes and writes a report for the engineer on call.</h3>
              <p className="b-measure"><strong>8 of 10</strong><span>Replay fixtures ranked first</span></p>
              <ul className="b-list"><li>The report names the summary, the timeline and evidence, and each ranked hypothesis with its confidence.</li><li>It proposes the next step and withholds commands that need a human approval.</li><li>It lists what it could not check, so silence never reads as a clean bill of health.</li></ul>
              <nav className="b-links"><a href="https://oncall-triage-agent.vercel.app">Live demo</a><a href="https://github.com/ahmed-145/oncall-triage-agent">Repository</a></nav>
            </div>
            <figure className="b-figure">
              <a href="/artifacts/oncall-report.png"><Shot layout="boldFigure" name="oncall-report" width={1100} height={861} alt="Container-memory incident report ranking a memory-limit failure first at 90% confidence" /></a>
              <figcaption>Replay evaluation</figcaption>
              <dl className="b-facts"><div><dt>Expected cause ranked first</dt><dd>8 / 10</dd></div><div><dt>Expected cause in top three</dt><dd>9 / 10</dd></div><div><dt>Model tokens used</dt><dd>0</dd></div></dl>
            </figure>
          </article>

          <article className="b-exhibit">
            <p className="b-num">02</p>
            <div className="b-copy">
              <p className="b-kicker">invoice-intake-triage</p>
              <p className="b-meta">Personal project · Python, OCR extraction, approval workflow</p>
              <h3>Supplier invoice emails turned into posted, matched ledger entries, with the ones that need a person held and explained.</h3>
              <p className="b-measure"><strong>9 of 25</strong><span>Posted with no human touch</span></p>
              <ul className="b-list"><li>Every invoice lands on an expected outcome, checked against a fixture file on each run.</li><li>Eleven were held with a reason code, and three above EGP 10,000 waited for a single-use approval token.</li><li>A rerun of the same inbox posts nothing, so a duplicate delivery can never pay twice.</li></ul>
              <nav className="b-links"><a href="https://github.com/ahmed-145/invoice-intake-triage">Repository</a><a href="https://github.com/ahmed-145/invoice-intake-triage/tree/main/runs">Recorded runs</a></nav>
            </div>
            <figure className="b-figure">
              <a href="/artifacts/invoice-digest.png"><Shot layout="boldFigure" name="invoice-digest" width={1100} height={927} alt="Invoice intake run digest showing nine posted, three waiting for approval, eleven exceptions and two dead letters" /></a>
              <p className="b-note">Digest written by the recorded run on synthetic invoices: 26 emails, 25 attachments, every outcome accounted for.</p>
              <figcaption>Recorded run · 2026-12-09</figcaption>
              <dl className="b-facts"><div><dt>Batch wall clock</dt><dd>1.8 s</dd></div><div><dt>Distinct outcomes</dt><dd>16</dd></div><div><dt>Tests, including the full batch</dt><dd>14</dd></div></dl>
            </figure>
          </article>

          <article id="featured" className="b-exhibit">
            <p className="b-num">03</p>
            <div className="b-copy">
              <p className="b-kicker">ACR-QA</p>
              <p className="b-meta">Personal project · Python, TypeScript, Docker sandbox, ECDSA attestation</p>
              <h3>A deterministic security scanner that verifies high-severity findings in a sandbox and signs each scan.</h3>
              <p className="b-measure"><strong>58.8%</strong><span>Recall on 22 RealVuln apps</span></p>
              <ul className="b-list"><li>Deterministic rules find candidates, then a sandbox confirms or drops each high-severity one.</li><li>The gate blocks the build on a confirmed high finding, as it does on the sample above.</li><li>Each scan is signed, so a result can be checked later without trusting the runner.</li></ul>
              <nav className="b-links"><Link href="/projects/acr-qa">Read case study</Link><a href="https://github.com/ahmed-145/ACR-QA">Repository</a></nav>
            </div>
            <figure className="b-figure">
              <a href="/artifacts/acr-qa-scan.png"><Shot layout="boldFigure" name="acr-qa-scan" width={1100} height={966} alt="ACR-QA local scan findings and quality gate result" /></a>
              <p className="b-note">Local scan of samples/local-scan, the intentionally vulnerable sample: two high findings, so the gate blocks the build.</p>
              <figcaption>Self-evaluated · RealVuln 2026</figcaption>
              <dl className="b-facts"><div><dt>Recall · 22 apps</dt><dd>58.8%</dd></div><div><dt>Recall · 16 held-out repos</dt><dd>53.0%</dd></div><div><dt>Confirmed precision · separate 30-repo corpus</dt><dd>96.4%</dd></div></dl>
            </figure>
          </article>

          <article className="b-exhibit">
            <p className="b-num">04</p>
            <div className="b-copy">
              <p className="b-kicker">DEPI URL shortener</p>
              <p className="b-meta">DEPI graduation project · Node.js, Docker Compose, NGINX, Prometheus, Grafana, Loki</p>
              <h3>A URL shortener with a full observability stack, load-tested locally at 100 concurrent users.</h3>
              <p className="b-measure"><strong>1,752</strong><span>Requests per second</span></p>
              <ul className="b-list"><li>Docker Compose stack with Prometheus, Grafana and Loki wired in from the start.</li><li>The load test ramps to 100 concurrent users; the dashboard above is that run, with no failures.</li><li>Written up as a case study, including the alert that never fired.</li></ul>
              <nav className="b-links"><Link href="/projects/url-shortener">Read case study</Link><a href="https://github.com/ahmed-145/containerized-url-shortener-monnitoring">Repository</a></nav>
            </div>
            <LoadFigure bold />
          </article>

          <Projects />
        </div>
      </section>

      <OpenSource />

      <div className="sheet">
        <section className="block-section" id="about"><h2 id="skills">How I build</h2><p>I use a coding agent as the typist and keep the judgement myself. Every number I publish comes from a run I can point at, and when a claim and the repository disagree, the repository wins. I test a feature before I trust it, and a green build is the floor rather than the finish. I would rather ship one thing I can measure than five I can only describe.</p></section>
        <section className="block-section" id="experience"><h2>Experience and education</h2>
          <div className="career"><strong>Raya IT</strong><span>Automation &amp; Agentic AI Trainee</span><time>Sep 2026 – Present</time></div>
          <div className="career"><strong>Digital Egypt Pioneers Initiative (MCIT – EYouth)</strong><span>DevOps Engineering Trainee</span><time>Jun 2025 – Dec 2025</time></div>
          <div className="career"><strong>NBK Egypt</strong><span>R&amp;D Intern · Development &amp; Application Management</span><time>Aug – Sep 2025</time></div>
          <div className="career"><strong>Emkay Foods</strong><span>Information Technology Intern</span><time>Aug 2024</time></div>
          <h3 className="label small education-label">Education</h3>
          <div className="career" id="recognition"><strong>KSIU</strong><span>BSc Computer Science · Software Engineering</span><time>Jun 2026</time></div>
        </section>
        <section className="block-section" id="writing"><h2>Writing</h2>
          <ul className="articles">
            <li><a href="https://dev.to/ahmed145/why-my-grafana-alert-never-fired-1ipp">Why my Grafana alert never fired</a><span>How a missing alert rule turned into a debugging lesson in observability.</span><time dateTime="2026-11-29">29 Nov 2026</time></li>
            <li><a href="https://dev.to/ahmed145/why-my-url-shortener-did-36-requests-a-second-not-225-1b53">Why my URL shortener did 36 requests a second, not 225</a><span>Reading a load test honestly, including the number that looked worse.</span><time dateTime="2026-11-29">29 Nov 2026</time></li>
          </ul>
          <nav className="inline-nav"><Link href="/blog">All technical writing</Link><Link id="currently" href="/now">What I’m doing now</Link></nav>
        </section>
        <footer className="block-section" id="contact"><h2>Contact</h2><p>Available now for backend, automation, agentic AI and infrastructure roles, remote or on-site.</p>
          <nav><a href="mailto:ahmedabbass871@gmail.com">Email</a><a href="https://github.com/ahmed-145">GitHub</a><a href="https://www.linkedin.com/in/ahmed-mahmoud-abbas/">LinkedIn</a><a href="https://leetcode.com/u/Ahmeed145/">LeetCode</a></nav>
        </footer>
      </div>
    </main>
  </>;
}

import Hero from "@/components/Hero";
import TopNav from "@/components/TopNav";
import Shot from "@/components/Shot";
import MetricsBar from "@/components/MetricsBar";
import Link from "next/link";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";
import LoadFigure from "@/components/LoadFigure";

export default function Home() {
  return <>
    <TopNav />
    <main className="sheet">
    <Hero />
    <MetricsBar />
    <section className="capabilities" aria-label="What I work on">
      <div><p className="cap-label">Agentic AI</p><p>Agents that triage, decide and hand back a report a person can check. MCP servers and tool-calling pipelines, with the model told what it may not do.</p><nav><a href="https://github.com/ahmed-145/oncall-triage-agent">oncall-triage-agent</a><a href="https://github.com/ahmed-145/essi-mcp">essi-mcp</a></nav></div>
      <div><p className="cap-label">Automation</p><p>Repetitive back-office work turned into a pipeline with reason codes, approvals and idempotent reruns, so a second run never double-posts.</p><nav><a href="https://github.com/ahmed-145/invoice-intake-triage">invoice-intake-triage</a><a href="https://github.com/ahmed-145/whatsapp-enquiry-automation">whatsapp-enquiry</a></nav></div>
      <div><p className="cap-label">Backend and data</p><p>Python and Rust services, SQL that holds, APIs that stay up. Built to be measured, not described.</p><nav><a href="https://github.com/ahmed-145/ACR-QA">ACR-QA</a><a href="https://github.com/ahmed-145/containerized-url-shortener-monnitoring">url-shortener</a></nav></div>
      <div><p className="cap-label">Infrastructure and security</p><p>Docker, Kubernetes, CI/CD, Prometheus and Grafana. Scanners that verify a finding before they call it one.</p><nav><a href="https://github.com/ahmed-145/ACR-QA">ACR-QA</a><a href="https://github.com/ahmed-145/ferrum-ai-gateway">ferrum</a></nav></div>
    </section>
    <section id="projects" className="work">
      <h2>Selected work</h2>
      <article className="exhibit">
        <div><p className="caption"><span>Fig. 01</span> oncall-triage-agent</p>
          <p className="fig-meta"><b>Personal project</b> · Python, FastAPI, LangGraph, MCP, Prometheus</p>
          <p>A Kubernetes incident triage agent that ranks likely causes and writes a report for the engineer on call.</p>
          <p className="measure">8 of 10</p><p className="label">Replay fixtures ranked first</p>
          <ul className="detail"><li>The report names the summary, the timeline and evidence, and each ranked hypothesis with its confidence.</li><li>It proposes the next step and withholds commands that need a human approval.</li><li>It lists what it could not check, so silence never reads as a clean bill of health.</li></ul>
          <nav><a href="https://oncall-triage-agent.vercel.app">Live demo</a><a href="https://github.com/ahmed-145/oncall-triage-agent">Repository</a></nav>
        </div>
        <figure className="artifact"><a href="/artifacts/oncall-report.png"><Shot name="oncall-report" width={1100} height={861} alt="Container-memory incident report ranking a memory-limit failure first at 90% confidence" /></a>
          <figcaption>Replay evaluation</figcaption><dl className="artifact-list">
          <div><dt>Expected cause ranked first</dt><dd>8 / 10</dd></div><div><dt>Expected cause in top three</dt><dd>9 / 10</dd></div><div><dt>Model tokens used</dt><dd>0</dd></div>
        </dl></figure>
      </article>
      <article className="exhibit">
        <div><p className="caption"><span>Fig. 02</span> invoice-intake-triage</p>
          <p className="fig-meta"><b>Personal project</b> · Python, OCR extraction, approval workflow</p>
          <p>Supplier invoice emails turned into posted, matched ledger entries, with the ones that need a person held and explained.</p>
          <p className="measure">9 of 25</p><p className="label">Posted with no human touch</p>
          <ul className="detail"><li>Every invoice lands on an expected outcome, checked against a fixture file on each run.</li><li>Eleven were held with a reason code, and three above EGP 10,000 waited for a single-use approval token.</li><li>A rerun of the same inbox posts nothing, so a duplicate delivery can never pay twice.</li></ul>
          <nav><a href="https://github.com/ahmed-145/invoice-intake-triage">Repository</a><a href="https://github.com/ahmed-145/invoice-intake-triage/tree/main/runs">Recorded runs</a></nav>
        </div>
        <figure className="artifact"><a href="/artifacts/invoice-digest.png"><Shot name="invoice-digest" width={1100} height={927} alt="Invoice intake run digest showing nine posted, three waiting for approval, eleven exceptions and two dead letters" /></a>
          <p className="label" style={{ marginBottom: "0.75rem" }}>Digest written by the recorded run on synthetic invoices: 26 emails, 25 attachments, every outcome accounted for.</p>
          <figcaption>Recorded run · 2026-12-09</figcaption>
          <dl className="artifact-list"><div><dt>Batch wall clock</dt><dd>1.8 s</dd></div><div><dt>Distinct outcomes</dt><dd>16</dd></div><div><dt>Tests, including the full batch</dt><dd>14</dd></div></dl>
        </figure>
      </article>
      <article id="featured" className="exhibit">
        <div><p className="caption"><span>Fig. 03</span> ACR-QA</p>
          <p className="fig-meta"><b>Personal project</b> · Python, TypeScript, Docker sandbox, ECDSA attestation</p>
          <p>A deterministic security scanner that verifies high-severity findings in a sandbox and signs each scan.</p>
          <p className="measure">58.8%</p><p className="label">Recall on 22 RealVuln apps</p>
          <ul className="detail"><li>Deterministic rules find candidates, then a sandbox confirms or drops each high-severity one.</li><li>The gate blocks the build on a confirmed high finding, as it does on the sample above.</li><li>Each scan is signed, so a result can be checked later without trusting the runner.</li></ul>
          <nav><Link href="/projects/acr-qa">Read case study</Link><a href="https://github.com/ahmed-145/ACR-QA">Repository</a></nav>
        </div>
        <figure className="artifact"><a href="/artifacts/acr-qa-scan.png"><Shot name="acr-qa-scan" width={1100} height={966} alt="ACR-QA local scan findings and quality gate result" /></a>
          <p className="label" style={{ marginBottom: "0.75rem" }}>Local scan of samples/local-scan, the intentionally vulnerable sample: two high findings, so the gate blocks the build.</p>
          <figcaption>Self-evaluated · RealVuln 2026</figcaption>
          <dl className="artifact-list"><div><dt>Recall · 22 apps</dt><dd>58.8%</dd></div><div><dt>Recall · 16 held-out repos</dt><dd>53.0%</dd></div><div><dt>Confirmed precision · separate 30-repo corpus</dt><dd>96.4%</dd></div></dl>
        </figure>
      </article>
      <article className="exhibit"><div><p className="caption"><span>Fig. 04</span> DEPI URL shortener</p>
        <p className="fig-meta"><b>DEPI graduation project</b> · Node.js, Docker Compose, NGINX, Prometheus, Grafana, Loki</p>
        <p>A URL shortener with a full observability stack, load-tested locally at 100 concurrent users.</p>
        <p className="measure">1,752</p><p className="label">Requests per second</p>
        <ul className="detail"><li>Docker Compose stack with Prometheus, Grafana and Loki wired in from the start.</li><li>The load test ramps to 100 concurrent users; the dashboard above is that run, with no failures.</li><li>Written up as a case study, including the alert that never fired.</li></ul><nav><Link href="/projects/url-shortener">Read case study</Link><a href="https://github.com/ahmed-145/containerized-url-shortener-monnitoring">Repository</a></nav></div><LoadFigure /></article>
      <Projects />
    </section>
    <OpenSource />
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
    </main>
  </>;
}

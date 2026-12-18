import Hero from "@/components/Hero";
import MetricsBar from "@/components/MetricsBar";
import Link from "next/link";
import OpenSource from "@/components/OpenSource";
import Projects from "@/components/Projects";
import LoadFigure from "@/components/LoadFigure";

export default function Home() {
  return <main className="sheet">
    <Hero />
    <OpenSource />
    <MetricsBar />
    <section id="projects" className="work">
      <h2>Selected work</h2>
      <article className="exhibit">
        <div><p className="caption"><span>Fig. 01</span> oncall-triage-agent</p>
          <p>A Kubernetes incident triage agent that ranks likely causes and writes a report for the engineer on call.</p>
          <p className="measure">8 of 10</p><p className="label">Replay fixtures ranked first</p>
          <nav><a href="https://oncall-triage-agent.vercel.app">Live demo</a><a href="https://github.com/ahmed-145/oncall-triage-agent">Repository</a></nav>
        </div>
        <figure className="artifact"><a href="/artifacts/oncall-report.png"><img src="/artifacts/oncall-report.png" alt="Container-memory incident report ranking a memory-limit failure first at 90% confidence" style={{ display: "block", width: "100%", height: "auto", marginBottom: "1rem" }} /></a>
          <figcaption>Replay evaluation</figcaption><dl className="artifact-list">
          <div><dt>Expected cause ranked first</dt><dd>8 / 10</dd></div><div><dt>Expected cause in top three</dt><dd>9 / 10</dd></div><div><dt>Model tokens used</dt><dd>0</dd></div>
        </dl></figure>
      </article>
      <article id="featured" className="exhibit">
        <div><p className="caption"><span>Fig. 02</span> ACR-QA</p><p>A deterministic security scanner that verifies high-severity findings in a sandbox and signs each scan.</p>
          <p className="measure">58.8%</p><p className="label">Recall on 22 RealVuln apps</p>
          <nav><Link href="/projects/acr-qa">Read case study</Link><a href="https://github.com/ahmed-145/ACR-QA">Repository</a></nav>
        </div>
        <figure className="artifact"><a href="/artifacts/acr-qa-scan.png"><img src="/artifacts/acr-qa-scan.png" alt="ACR-QA local scan findings and quality gate result" style={{ display: "block", width: "100%", height: "auto", marginBottom: "1rem" }} /></a>
          <p className="label" style={{ marginBottom: "0.75rem" }}>Local scan of samples/local-scan, the intentionally vulnerable sample: two high findings, so the gate blocks the build.</p>
          <figcaption>Self-evaluated · RealVuln 2026</figcaption>
          <dl className="artifact-list"><div><dt>Recall · 22 apps</dt><dd>58.8%</dd></div><div><dt>Recall · 16 held-out repos</dt><dd>53.0%</dd></div><div><dt>Confirmed precision · separate 30-repo corpus</dt><dd>96.4%</dd></div></dl>
        </figure>
      </article>
      <article className="exhibit"><div><p className="caption"><span>Fig. 03</span> DEPI URL shortener</p><p>A URL shortener with a full observability stack, load-tested locally at 100 concurrent users.</p>
        <p className="measure">1,752</p><p className="label">Requests per second</p><nav><Link href="/projects/url-shortener">Read case study</Link><a href="https://github.com/ahmed-145/containerized-url-shortener-monnitoring">Repository</a></nav></div><LoadFigure /></article>
      <Projects />
    </section>
    <section className="block-section" id="about"><h2 id="skills">How I build</h2><p>I use a coding agent as the typist and keep the judgement myself. Every number I publish comes from a run I can point at, and when a claim and the repository disagree, the repository wins. I test a feature before I trust it, and a green build is the floor rather than the finish. I would rather ship one thing I can measure than five I can only describe.</p></section>
    <section className="block-section" id="experience"><h2>Experience and education</h2>
      <div className="career"><strong>Raya IT</strong><span>Automation &amp; Agentic AI Trainee</span><time>Sep 2026 – Present</time></div>
      <div className="career"><strong>Digital Egypt Pioneers Initiative (MCIT – EYouth)</strong><span>DevOps Engineering Trainee</span><time>Jun 2025 – Dec 2025</time></div>
      <div className="career"><strong>NBK Egypt</strong><span>R&amp;D Intern · Development &amp; Application Management</span><time>Aug – Sep 2025</time></div>
      <div className="career"><strong>Emkay Foods</strong><span>Information Technology Intern</span><time>Aug 2024</time></div>
      <h3 className="label small education-label">Education</h3>
      <div className="career" id="recognition"><strong>KSIU</strong><span>BSc Computer Science · Software Engineering</span><time>Jun 2026</time></div>
    </section>
    <section className="block-section"><h2>Writing</h2><nav><Link href="/blog">Technical writing</Link><Link id="currently" href="/now">What I’m doing now</Link></nav></section>
    <footer className="block-section" id="contact"><h2>Contact</h2><p>Available now for backend, DevOps, and SRE roles, remote or on-site.</p>
      <nav><a href="mailto:ahmedabbass871@gmail.com">Email</a><a href="https://github.com/ahmed-145">GitHub</a><a href="https://www.linkedin.com/in/ahmed-mahmoud-abbas/">LinkedIn</a><a href="https://leetcode.com/u/Ahmeed145/">LeetCode</a></nav>
    </footer>
  </main>;
}

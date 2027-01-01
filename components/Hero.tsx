import Shot from "./Shot";

export default function Hero() {
  return (
    <header id="hero" className="hero">
      <div className="hero-copy">
      <p className="name">Ahmed Mahmoud Abbas</p>
      <p className="identity">Recent computer science graduate, June 2026. Looking for junior backend, DevOps, QA and AI automation roles, in Egypt, the Gulf or remote.</p>
      <p className="status"><span className="dot" aria-hidden="true" />Available now · Cairo · UTC+2</p>
      <h1>I build systems that <em>ship.</em></h1>
      <p className="lede">Agentic AI, automation and the backend underneath. I build the thing, run it, and publish the number it held.</p>
      <nav className="hero-actions" aria-label="Introduction">
        <a className="cv-button" href="/Ahmed_Mahmoud_Abbas_CV.pdf" download>Download CV <span className="cv-meta">PDF · 118 KB</span></a>
        <a href="#projects">Read the work</a>
        <a href="https://github.com/ahmed-145">GitHub</a>
        <a href="mailto:ahmedabbass871@gmail.com">Email</a>
      </nav>
      </div>
      <figure className="hero-shot">
        <Shot
          layout="hero"
          name="hero-dashboard"
          width={1100}
          height={465}
          priority
          alt="Grafana dashboard from the URL shortener showing 20,000 links stored and the URL creation rate under load"
        />
        <figcaption>Grafana from the DEPI URL shortener, 20,000 links in · 100 concurrent users, P95 68 ms</figcaption>
      </figure>
    </header>
  );
}

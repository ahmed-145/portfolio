export default function About() {
  return (
    <section id="about" className="pt-16 pb-8 px-6">
      <div className="max-w-[1100px] mx-auto in-view">
        <h2 className="font-mono text-2xl md:text-3xl font-bold mb-8 section-heading">
          <span className="text-[#818cf8]">#</span>{" "}
          <span className="text-[#f4f4f5]">about</span>
        </h2>
        <div className="max-w-2xl space-y-5 text-[#a1a1aa] leading-relaxed text-base">
          <p>
            Recent Computer Science graduate (June 2026) with hands-on experience from
            internships and projects across banking, compliance, and infrastructure.
            Built a deterministic security scanner from scratch that reaches 58.8% recall
            on the RealVuln 2026 set at $0, shipped four prototypes to{" "}
            <span className="text-[#818cf8] font-medium">NBK Egypt&apos;s</span> internal teams,
            and delivered a full observability stack handling{" "}
            <span className="text-[#f4f4f5]">1,752 req/sec</span> at 100 concurrent users with P95 at 68 ms under
            Egypt&apos;s nationally sponsored{" "}
            <span className="text-[#818cf8] font-medium">DEPI program</span>.
          </p>
          <p>
            Selected for ICPC, Honorable Mention at ECPC 2024. Available now on 14 days&apos;
            notice for remote or on-site roles.
          </p>
          <p>
            I&apos;m drawn to systems where reliability isn&apos;t optional. Observability, fault
            tolerance, and clean architecture are things I design in from day one, not retrofit later.
          </p>

          {/* Engineering manifesto */}
          <div className="pt-5 border-t border-[#1a1a1a]">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#8b8b95] mb-3">
              {"// philosophy"}
            </p>
            <blockquote className="text-sm text-[#a1a1aa] leading-relaxed border-l-2 border-[#6366f1]/30 pl-4 italic">
              Ship working systems over impressive architectures. Observability before
              optimization. If it can&apos;t be tested in CI, it shouldn&apos;t exist in prod. Delete
              code aggressively. The simplest thing that works is often the most elegant —
              complexity is technical debt with compounding interest.
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

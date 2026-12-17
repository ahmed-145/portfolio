"use client";
import { useInView } from "@/hooks/useInView";
import { useSpotlight } from "@/hooks/useSpotlight";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

const stack = [
  "Python", "FastAPI", "AST + Taint", "Semgrep", "Docker",
  "ECDSA + Dilithium3", "PostgreSQL", "Redis", "GitHub Actions",
];

const pipeline = [
  { label: "GitHub Push", icon: "↑" },
  { label: "CI/CD", icon: "⚙" },
  { label: "Deterministic Engine", icon: "✦", accent: true },
  { label: "Exploit Verifier", icon: "🧪" },
  { label: "Attestation", icon: "🔏" },
];

export default function FeaturedProject() {
  const { ref, inView } = useInView();
  const cardRef = useSpotlight<HTMLDivElement>();

  return (
    <section
      id="featured"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-10 md:py-14 px-6"
    >
      <div className={`max-w-[1100px] mx-auto reveal ${inView ? "in-view" : ""}`}>
        <h2 className="font-mono text-2xl md:text-3xl font-bold mb-8 section-heading">
          <span className="text-[#818cf8]">#</span>{" "}
          <span className="text-[#f4f4f5]">featured_project</span>
        </h2>

        <div ref={cardRef} className="relative border border-[#1a1a1a] border-l-[4px] border-l-[#6366f1] bg-[#111111] rounded-lg p-8 md:p-10 card-hover">
          {/* Header */}
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-mono text-2xl md:text-3xl font-bold text-[#f4f4f5]">
                ACR-QA
              </h3>
              <p className="text-[#818cf8] font-mono text-sm mt-1">
                Deterministic security scanner — no LLM, no hallucinations
              </p>
            </div>
            <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded border border-[#4ade80] text-[#4ade80] tracking-widest uppercase bg-[#4ade80]/5 whitespace-nowrap shrink-0 mt-1">
              GRADUATION PROJECT
            </span>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              { value: "58.8%", label: "RealVuln recall · 22 apps" },
              { value: "53.0%", label: "recall · 16 held-out repos" },
              { value: "96.4%", label: "confirmed precision" },
              { value: "3,058", label: "tests passing · 3,149 collected" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 min-w-[110px] max-w-[180px] bg-[#0d0d0d] border border-[#1a1a1a] rounded-lg p-4 text-center"
              >
                <div className="font-mono text-2xl font-bold text-[#818cf8]">{stat.value}</div>
                <div className="font-mono text-xs text-[#a1a1aa] mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          <p className="text-[#a1a1aa] text-base leading-relaxed max-w-3xl mb-8">
            ACR-QA is a deterministic security scanner that verifies high-severity findings in a sandbox and signs each scan.
            In self-evaluation at $0 in model fees, recall reached 58.8% across 22 RealVuln apps and 53.0% on 16 held-out repos, with 96.4% Confirmed-tier precision on a separate 30-repo corpus.
          </p>

          {/* Pipeline diagram */}
          <div className="mb-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#8b8b95] mb-3">pipeline</p>
            <div className="flex flex-wrap items-center gap-1.5">
              {pipeline.map((step, i) => (
                <div key={step.label} className="flex items-center gap-1.5">
                  <div
                    className={`px-3 py-1.5 rounded border font-mono text-xs ${
                      step.accent
                        ? "border-[#6366f1]/50 bg-[#6366f1]/8 text-[#f4f4f5]"
                        : "border-[#2a2a2a] bg-[#0d0d0d] text-[#a1a1aa]"
                    }`}
                  >
                    {step.label}
                  </div>
                  {i < pipeline.length - 1 && (
                    <span className="text-[#8b8b95] font-mono text-xs">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {stack.map((s) => (
              <span
                key={s}
                className="tag-chip font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded border border-[#6366f1]/30 text-[#818cf8] bg-[#6366f1]/5"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://github.com/ahmed-145/ACR-QA"
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow inline-flex items-center gap-2 font-mono text-sm text-[#f4f4f5] hover:text-[#818cf8]"
              style={{ transition: "color 160ms var(--ease-out)" }}
            >
              View on GitHub
              <ExternalLink size={14} className="arrow" />
            </a>
            <Link
              href="/projects/acr-qa"
              className="link-arrow inline-flex items-center gap-2 font-mono text-sm text-[#a1a1aa] hover:text-[#818cf8]"
              style={{ transition: "color 160ms var(--ease-out)" }}
            >
              Full case study <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { OpenContributions } from "@/components/OpenSource";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now — Ahmed Mahmoud Abbas",
  description: "What Ahmed Mahmoud Abbas is doing right now. Updated December 2026.",
};

const NOW_ENTRIES = [
  {
    category: "work",
    items: [
      "Graduated BSc Computer Science (Software Engineering) from KSIU — June 2026. Actively looking for the right backend, DevOps, or SRE role, remote or on-site.",
      "ACR-QA is shipped and open-source — deterministic security scanner, 58.8% RealVuln 2026 recall and 53.0% on held-out repos, self-evaluated, at $0 in model fees, with exploit-verified and cryptographically-signed findings. Graduation project defended.",
      "NBK Egypt R&D internship complete — delivered 4 AI/ML prototypes into a live banking environment over 6 weeks (extended by 2 weeks based on performance).",
      "DEPI DevOps program complete — capstone URL shortener validated at 1,752 req/sec at 100 concurrent users (Apache Bench), full Prometheus/Grafana/K8s/Terraform stack.",
    ],
  },
  {
    category: "building",
    items: [
      "ferrum — pure Rust AI gateway (tokio + axum) targeting <500µs per-request overhead and 15× the throughput of Python gateways (design targets, not yet measured). Motivated by LLM agentic loops where Python's GIL compounds latency at scale.",
      "Kim (co-built with Adam Maged) — cross-platform AI agent platform with full OS control, 27 MCP tools, multi-LLM support, and phone-to-PC task dispatch. Active development.",
      "ACR-QA maintenance — post-graduation cleanup, SLSA L3 provenance, Dilithium3 attestation hardening.",
    ],
  },
  {
    category: "reading",
    items: [
      "Designing Data-Intensive Applications — Kleppmann. The replication chapter changed how I think about distributed consistency.",
      "The Pragmatic Programmer — hitting differently after shipping real production systems.",
      "Rust async internals — specifically tokio's work-stealing scheduler to understand ferrum's concurrency model.",
    ],
  },
  {
    category: "thinking_about",
    items: [
      "How much of LLM 'intelligence' is just retrieval, and what that means for RAG system design.",
      "Why observability is a product problem, not a DevOps problem — teams that instrument from day one ship faster.",
      "The gap between 'it works on my machine' and 'it works at 3am under load' — and how to close it structurally.",
      "Post-quantum cryptography timelines: Shor's algorithm gives ~5–10 years, which means signing audit records today with Dilithium3 matters.",
    ],
  },
  {
    category: "outside_work",
    items: [
      "Training for a full marathon — currently building base mileage.",
      "Learning French — targeting B2, currently working through grammar and listening comprehension.",
      "Sharpening C++ algorithms on NeetCode 150 — currently on trees (265 LeetCode solved: 112E · 135M · 18H).",
    ],
  },
  {
    category: "looking_for",
    items: [
      "Backend or DevOps/SRE engineering roles — remote or Cairo-based. UTC+2 (great overlap with European teams).",
      "Teams where reliability, observability, and clean architecture are designed in from day one — not retrofitted.",
      "Graduated June 2026. Available now.",
    ],
  },
];

export default function NowPage() {
  return <main className="document"><Link href="/">← Home</Link><h1>Now</h1>
    <p>Last updated December 2026, Cairo, Egypt. <a href="https://nownownow.com/about">About now pages</a></p>
    {NOW_ENTRIES.map(group => <section key={group.category}><h2>{group.category.replace(/_/g, " ")}</h2><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}
    <OpenContributions /><a href="mailto:ahmedabbass871@gmail.com">Email</a></main>;
}

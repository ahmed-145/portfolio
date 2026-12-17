import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing — Ahmed Mahmoud Abbas",
  description: "Technical writing on backend engineering, DevOps, and systems design.",
};

const UPCOMING = [
  {
    title: "Building Redis from Scratch in Rust: What the Borrow Checker Teaches You About Concurrency",
    tags: ["Rust", "Systems", "Concurrency"],
    status: "drafting",
  },
  {
    title: "Observability-First Engineering: How to Instrument a System Before You Optimize It",
    tags: ["DevOps", "Prometheus", "Grafana"],
    status: "drafting",
  },
  {
    title: "No AI, No Hallucinations: How a Deterministic Scanner Measures RealVuln Recall at $0",
    tags: ["Security", "Static Analysis", "Determinism"],
    status: "planning",
  },
  {
    title: "The Gap Between 'It Works' and 'It Works at 3am Under Load'",
    tags: ["Production", "Reliability", "SRE"],
    status: "planning",
  },
  {
    title: "Late-Fusion Vector Intersection: A Better Way to Do Multi-Seed Recommendation",
    tags: ["Embeddings", "Qdrant", "Search"],
    status: "planning",
  },
];

export default function BlogPage() {
  return <main className="document"><Link href="/">← Home</Link><h1>Writing</h1>
    <p>Technical writing on backend engineering, DevOps, and systems design.</p>
    <h2>Upcoming</h2>{UPCOMING.map(post => <article key={post.title}><p className="label">{post.status}</p><h3>{post.title}</h3><p className="tags">{post.tags.join(" · ")}</p></article>)}
    <a href="mailto:ahmedabbass871@gmail.com?subject=Notify me when you publish">Email me about new posts</a>
  </main>;
}

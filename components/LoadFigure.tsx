"use client";
import { useEffect, useRef } from "react";
import Shot from "./Shot";

export default function LoadFigure({ bold = false }: { bold?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const figure = ref.current;
    if (!figure) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        figure.dataset.drawn = "true";
        observer.disconnect();
      }
    });
    observer.observe(figure);
    return () => observer.disconnect();
  }, []);
  return <figure ref={ref} className="artifact load">
    <a href="/artifacts/depi-dashboard.png"><Shot layout={bold ? "boldLoad" : "artifact"} name="depi-dashboard" width={1100} height={764} alt="Grafana dashboard showing the local URL shortener after the Apache Bench run" /></a>
          <figcaption>Apache Bench · POST /api/shorten</figcaption>
    <svg viewBox="0 0 360 104" role="img" aria-label="Throughput rose from 1,128 req/s at 10 users to 1,606 at 50 and 1,752 at 100.">
      <path d="M12 24H348 M12 58H348 M12 92H348" fill="none" stroke="#44464a"/>
      <path className="trace" pathLength="1" d="M12 82 L161 39 L348 26" fill="none" stroke="#6366F1" strokeWidth="3"/>
    </svg>
    <div className="axis"><span>10 users</span><span>50 users</span><span>100 users</span></div>
    <p>P95 latency <b>68 ms</b></p>
  </figure>;
}

import { ArrowUpRight } from "lucide-react";

const merged = [
  { repo: "PostHog/posthog-js", number: 5910, date: "2026-11-30", summary: "Declares the Babel runtime needed by the React Native Expo plugin, updates the lockfile, and checks the dependency and plugin import." },
  { repo: "neul-labs/fastworker", number: 23, date: "2026-12-15", summary: "Adds a CI job for pip-audit and licence checks, a narrow ignore list, Dependabot configuration, and local contributor instructions." },
  { repo: "Tejo0507/anyface", number: 93, date: "2026-12-16", summary: "Adds pytest-cov, reports coverage in the CI test job, and documents the local coverage command for contributors." },
];

const open = [
  { repo: "kubernetes/minikube", number: 24159, summary: "Document how to switch between existing Minikube profiles." },
  { repo: "kubevela/kubevela", number: 7868, summary: "Expose read errors in vela/query returns for list and collect." },
  { repo: "NVlabs/sionna", number: 1210, summary: "Make downlink_fair_power_control sum to the power budget." },
  { repo: "theskumar/python-dotenv", number: 768, summary: "Keep the export prefix when set_key replaces a line." },
  { repo: "iamvisheshsrivastava/AirKube", number: 45, summary: "Add Ruff and mypy checks to the workflow." },
  { repo: "NousResearch/hermes-agent", number: 170692, summary: "Default the memory write style to compact key=value notation." },
];

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export default function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="py-10 md:py-14 px-6">
      <div className="max-w-[1100px] mx-auto in-view">
        <h2 id="open-source-title" className="section-heading font-mono text-2xl md:text-3xl font-bold">
          <span className="text-[#818cf8]">#</span> open source
        </h2>
        <p className="font-mono text-lg sm:text-xl mt-6 mb-6">
          <strong>27</strong> pull requests, <strong className="text-[#818cf8]">16</strong> merged
        </p>
        <ul className="rounded-lg border border-[#1a1a1a] bg-[#111111] divide-y divide-[#27272a]">
          {merged.map(({ repo, number, date, summary }) => (
            <li key={repo}>
              <a href={`https://github.com/${repo}/pull/${number}`} className="group block px-4 py-4 sm:px-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono">
                  <span className="text-sm font-semibold group-hover:text-[#818cf8]">{repo} <span className="text-[#818cf8]">#{number}</span></span>
                  <span className="text-xs text-[#a1a1aa]">Merged <time dateTime={date}>{dateFormat.format(new Date(date))}</time></span>
                </div>
                <p className="mt-2 text-sm text-[#a1a1aa] leading-relaxed">{summary}</p>
              </a>
            </li>
          ))}
        </ul>
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#a1a1aa] mt-7 mb-2">Open</h3>
        <ul className="divide-y divide-[#27272a]">
          {open.map(({ repo, number, summary }) => (
            <li key={repo}>
              <a href={`https://github.com/${repo}/pull/${number}`} className="group grid grid-cols-[1fr_auto] md:grid-cols-[20rem_1fr_auto] items-baseline gap-x-3 gap-y-1 py-2.5">
                <span className="font-mono text-sm group-hover:text-[#818cf8]">{repo} <span className="text-[#818cf8]">#{number}</span></span>
                <span className="col-start-1 md:col-start-2 row-start-2 md:row-start-1 text-sm text-[#a1a1aa]">{summary}</span>
                <ArrowUpRight aria-hidden="true" size={14} className="row-start-1 col-start-2 md:col-start-3 text-[#8b8b95]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const merged = [
  { repo: "etisamhaq/Montlify", number: 40, date: "2026-12-28", label: "Agent generator tools", short: "Agent tools", summary: "Exposes the resume, LinkedIn and itinerary generators as agent tools." },
  { repo: "agentshow/workbenchbridge", number: 34, date: "2026-12-24", label: "POSIX smoke test", short: "Smoke test", summary: "Adds a POSIX quickstart smoke test to the workflow." },
  { repo: "etisamhaq/Montlify", number: 36, date: "2026-12-24", label: "Agent writing tools", short: "Writing tools", summary: "Exposes the email and social media generators as writing tools." },
  { repo: "Tejo0507/anyface", number: 93, date: "2026-12-16", label: "CI coverage reporting", short: "Coverage", summary: "Reports coverage in the CI test job and documents the local command." },
  { repo: "neul-labs/fastworker", number: 23, date: "2026-12-15", label: "Dependency and licence audit", short: "CI audit", summary: "Adds a dependency vulnerability and licence audit job to CI." },
  { repo: "PostHog/posthog-js", number: 5910, date: "2026-11-30", label: "Expo plugin runtime dependency", short: "Expo deps", summary: "Declares the Babel runtime needed by the React Native Expo plugin." },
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
  return <section className="block-section ledger" id="open-source" aria-labelledby="open-source-title">
    <div className="ledger-inner">
      <h2 id="open-source-title">Open source</h2>
      <p className="ledger-lede">Six of my 36 pull requests were merged into other people&apos;s projects.</p>
      <ul className="ledger-list">{merged.map(({ repo, number, date, label, short, summary }) => <li key={`${repo}#${number}`}>
        <a className="ledger-repo" href={`https://github.com/${repo}/pull/${number}`} title={summary}>
          <span className="ledger-slug">{repo}</span> <span className="ledger-num">#{number}</span>
        </a>
        <span className="ledger-what"><span className="long">{label}</span><span className="short">{short}</span></span>
        <time dateTime={date}><span className="long">{dateFormat.format(new Date(date))}</span><span className="short">{date}</span></time>
      </li>)}</ul>
      <details className="pending"><summary>Six more are open and waiting on review</summary>
        <ul>{open.map(({ repo, number, summary }) => <li key={`${repo}#${number}`}>
          <a href={`https://github.com/${repo}/pull/${number}`}>{repo} #{number}</a><span>{summary}</span>
        </li>)}</ul>
      </details>
    </div>
  </section>;
}

export function OpenContributions() {
  return <section><h2>Open contributions</h2><p>36 pull requests, 24 merged, 6 into other people&apos;s repositories.</p>
    <ul>{open.map(({repo, number, summary}) => <li key={repo}><a href={`https://github.com/${repo}/pull/${number}`}>{repo} #{number}</a> · {summary}</li>)}</ul>
  </section>;
}

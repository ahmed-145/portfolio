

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
  return <section className="evidence" id="open-source">
    <p>Three of my 27 pull requests were merged into other people&apos;s projects.</p>
    <ul>{merged.map(({ repo, number, date, summary }, i) => <li key={repo}>
      <a href={`https://github.com/${repo}/pull/${number}`}><span>{repo}</span> #{number}</a>
      <span title={summary}><span className="long">{["Expo plugin runtime dependency", "Dependency and licence audit", "CI coverage reporting"][i]}</span><span className="short">{["Expo deps", "CI audit", "Coverage"][i]}</span></span>
      <time dateTime={date}><span className="long">{dateFormat.format(new Date(date))}</span><span className="short">{date}</span></time>
    </li>)}</ul>
  </section>;
}

export function OpenContributions() {
  return <section><h2>Open contributions</h2><p>27 pull requests, 16 merged.</p>
    <ul>{open.map(({repo, number, summary}) => <li key={repo}><a href={`https://github.com/${repo}/pull/${number}`}>{repo} #{number}</a> · {summary}</li>)}</ul>
  </section>;
}

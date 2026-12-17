const stats = [
  ["1,752", "req/s at 100 concurrent users"], ["58.8%", "recall on 22 apps"],
  ["3,058", "tests passing"], ["3", "merged upstream"],
];

export default function MetricsBar() {
  return (
    <dl className="numbers">{stats.map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  );
}

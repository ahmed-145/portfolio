type Stat = { value: number; suffix?: string; label: string; detail?: string };

const stats: Stat[] = [
  { value: 21, label: "projects built" },
  { value: 3058, label: "tests passing", detail: "3,149 collected" },
  { value: 1752, suffix: " req/s", label: "throughput", detail: "100 concurrent users" },
  { value: 265, label: "LeetCode solved" },
];

export default function MetricsBar() {
  return (
    <section
      className="border-y border-[#1a1a1a] bg-[#0d0d0d] py-5 px-6"
    >
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#1a1a1a]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center md:px-2 first:md:pl-0 last:md:pr-0"
            >
              <span className="font-mono text-2xl sm:text-3xl font-bold text-[#818cf8] leading-none tabular-nums whitespace-nowrap">
                {stat.value.toLocaleString("en-US")}
                {stat.suffix && <span className="align-baseline text-xl sm:text-2xl">{stat.suffix}</span>}
              </span>
              <span className="font-mono text-xs text-[#8b8b95] mt-1.5 uppercase tracking-wider">
                {stat.label}
              </span>
              {stat.detail && <span className="font-mono text-xs text-[#8b8b95]">{stat.detail}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

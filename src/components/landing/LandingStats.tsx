import { useCountUp, useReveal } from "./hooks";

interface StatItem {
  target: number;
  suffix: string;
  color: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 10000, suffix: "+", color: "", label: "eleitores gerenciados" },
  { target: 500,   suffix: "+", color: "#f59e0b", label: "campanhas ativas" },
  { target: 98,    suffix: "%", color: "#10b981", label: "de satisfação" },
  { target: 43,    suffix: "+", color: "#22d3ee", label: "municípios cobertos" },
];

function StatCounter({ target, suffix, color, label }: StatItem) {
  const { ref, value } = useCountUp(target, suffix);
  return (
    <div ref={ref} className="text-center">
      <div
        className={color ? "" : "landing-grad-text"}
        style={{
          fontFamily: "Bebas Neue, cursive",
          fontSize: "clamp(2.8rem,5vw,3.5rem)",
          color: color || undefined,
          lineHeight: 1,
          ...(color ? {} : {}),
        }}
      >
        {value}
      </div>
      <div className="text-xs text-slate-500 mt-1.5 uppercase tracking-widest" style={{ fontFamily: "Syne, sans-serif" }}>
        {label}
      </div>
    </div>
  );
}

export default function LandingStats() {
  const ref = useReveal();

  return (
    <section style={{ background: "linear-gradient(90deg,rgba(10,17,34,.98),rgba(7,13,28,.98))", borderTop: "1px solid rgba(59,130,246,.12)", borderBottom: "1px solid rgba(59,130,246,.12)" }}>
      <div ref={ref} className="landing-reveal max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

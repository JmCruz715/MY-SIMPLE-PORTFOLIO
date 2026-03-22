"use client";

const stats = [
  { value: "5+", label: "Projects" },
  { value: "2+", label: "Years" },
  { value: "100+", label: "Commits" },
];

export function StatsSection() {
  return (
    <div className="flex justify-center items-center gap-[50px] mb-[45px] px-5">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`text-center animate-pop-in transition-transform duration-300 hover:-translate-y-0.5 delay-${index + 1}`}
          style={{ animationDelay: `${0.9 + index * 0.1}s` }}
        >
          <div className="text-lg font-bold text-[var(--foreground)] mb-1.5 tracking-tight">
            {stat.value}
          </div>
          <div className="text-[10px] text-[var(--muted)] font-medium">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

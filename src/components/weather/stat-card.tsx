import type { ReactNode } from "react";

type StatCardProps = {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
};

export function StatCard({ icon, label, value, hint }: StatCardProps) {
  return (
    <div className="glass-subtle rounded-2xl p-4">
      <div className="text-muted flex items-center gap-2">
        <span className="bg-accent-soft text-accent flex h-8 w-8 items-center justify-center rounded-xl">
          {icon}
        </span>
        <span className="text-sm">{label}</span>
      </div>
      <p className="text-foreground mt-3 text-2xl font-semibold">{value}</p>
      <p className="text-muted mt-1 text-xs">{hint}</p>
    </div>
  );
}

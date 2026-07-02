import type { LucideIcon } from "lucide-react";
import clsx from "clsx";

type StatCardProps = {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "positive" | "neutral";
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
};

export function StatCard({
  label,
  value,
  delta,
  deltaTone = "neutral",
  icon: Icon,
  iconBg,
  iconColor,
}: StatCardProps) {
  return (
    <div className="rounded-xl bg-surface border border-border p-4">
      <div
        className={clsx(
          "w-9 h-9 rounded-lg flex items-center justify-center mb-3",
          iconBg,
        )}
      >
        <Icon size={18} className={iconColor} />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">
        {label}
      </p>
      <p className="mt-1 text-2xl font-bold text-text-primary">{value}</p>
      {delta && (
        <p
          className={clsx(
            "mt-1 text-xs",
            deltaTone === "positive" ? "text-success" : "text-text-muted",
          )}
        >
          {delta}
        </p>
      )}
    </div>
  );
}

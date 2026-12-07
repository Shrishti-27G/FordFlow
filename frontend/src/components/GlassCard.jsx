
import { TrendingUp } from "lucide-react";

export default function GlassCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  iconColor = "text-blue-400",
}) {
  return (
    <div className="glass glass-hover group relative overflow-hidden rounded-2xl p-5">

      {/* Background glow */}
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-blue-400/20" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className={`rounded-xl border border-white/10 bg-white/5 p-3 ${iconColor}`}>
            <Icon size={22} />
          </div>
        )}
      </div>

      <div className="relative mt-5 flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {subtitle}
        </p>

        {trend && (
          <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-medium text-emerald-400">
            <TrendingUp size={13} />
            {trend}
          </span>
        )}
      </div>

    </div>
  );
}

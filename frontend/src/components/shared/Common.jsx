import React from "react";

export function StatCard({ icon: Icon, label, value, change, accent = "blue", testId }) {
  const iconMap = {
    blue: "stat-icon-blue",
    emerald: "stat-icon-emerald",
    amber: "stat-icon-amber",
    rose: "stat-icon-rose",
    indigo: "stat-icon-indigo",
  };
  return (
    <div data-testid={testId} className="panel panel-hover p-5">
      <div className="flex items-start justify-between">
        <div className={`stat-icon w-11 h-11 rounded-xl flex items-center justify-center ${iconMap[accent]}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
        {change != null && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${change >= 0 ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50"}`}>
            {change >= 0 ? "+" : ""}{change}%
          </span>
        )}
      </div>
      <div className="mt-4 text-[26px] leading-none font-bold tracking-tight text-slate-900 tabular-nums">{value}</div>
      <div className="text-sm text-slate-500 mt-1.5">{label}</div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    open: "bg-blue-50 text-blue-700 border-blue-200",
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    closed: "bg-slate-100 text-slate-600 border-slate-200",
    rejected: "bg-rose-50 text-rose-700 border-rose-200",
    suspended: "bg-rose-50 text-rose-700 border-rose-200",
    draft: "bg-slate-100 text-slate-600 border-slate-200",
    new: "bg-blue-50 text-blue-700 border-blue-200",
    viewed: "bg-indigo-50 text-indigo-700 border-indigo-200",
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    won: "bg-emerald-50 text-emerald-700 border-emerald-200",
    lost: "bg-rose-50 text-rose-700 border-rose-200",
    approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };
  const labels = {
    open: "Açıq", active: "Aktiv", pending: "Gözləyir", closed: "Bağlı", rejected: "Rədd edilib",
    suspended: "Dayandırılıb", draft: "Qaralama", new: "Yeni", viewed: "Baxılıb",
    accepted: "Qəbul edilib", won: "Qazanılıb", lost: "İtirilib", approved: "Təsdiqlənib",
  };
  const cls = styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-medium ${cls}`}>
      {labels[status] || status}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-16 px-4">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl stat-icon stat-icon-blue mx-auto flex items-center justify-center mb-4 shadow-sm">
          <Icon className="w-7 h-7" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      {description && <p className="text-sm text-slate-500 mt-1.5 max-w-md mx-auto leading-relaxed">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="text-slate-500 mt-2 text-sm sm:text-base">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

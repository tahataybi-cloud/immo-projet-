export default function StatCard({ title, value, unit, trend, color = "blue" }) {
  const palette = {
    blue: "from-blue-50 to-blue-100/60 text-blue-700 border-blue-200",
    emerald: "from-emerald-50 to-emerald-100/60 text-emerald-700 border-emerald-200",
    amber: "from-amber-50 to-amber-100/60 text-amber-700 border-amber-200",
    violet: "from-violet-50 to-violet-100/60 text-violet-700 border-violet-200"
  };

  return (
    <div className={`rounded-3xl border bg-gradient-to-br p-5 shadow-sm ${palette[color] || palette.blue}`}>
      <p className="text-xs uppercase tracking-[0.15em] text-slate-500">{title}</p>
      <p className="mt-3 flex items-end gap-2">
        <span className="text-3xl font-bold text-slate-900">{value}</span>
        {unit ? <span className="pb-1 text-xs uppercase text-slate-500">{unit}</span> : null}
      </p>
      {trend ? <p className="mt-3 text-sm text-slate-600">{trend}</p> : null}
    </div>
  );
}

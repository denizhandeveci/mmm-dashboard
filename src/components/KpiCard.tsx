type KpiCardProps = {
  label: string;
  value: string;
  change: string; // e.g. "+12%" or "-3%"
  positive?: boolean;
};

export default function KpiCard({
  label,
  value,
  change,
  positive = true,
}: KpiCardProps) {
  return (
    <div className="bg-white rounded-xl border p-4 flex flex-col gap-2">
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-xl font-semibold text-slate-900">{value}</span>
      <span
        className={`text-xs font-medium ${
          positive ? "text-emerald-600" : "text-red-500"
        }`}
      >
        {change} son 30 gün
      </span>
    </div>
  );
}

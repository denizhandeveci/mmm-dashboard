type FinancialHealthProps = {
  score?: number; // 0–100
};

export default function FinancialHealth({ score = 78 }: FinancialHealthProps) {
  return (
    <div className="bg-white rounded-xl border p-4 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold">Finansal Sağlık</h2>
        <span className="text-sm font-semibold text-emerald-600">
          {score} / 100
        </span>
      </div>

      <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-3 bg-emerald-500 transition-all"
          style={{ width: `${score}%` }}
        />
      </div>

      <p className="text-xs text-slate-500">
        Nakit akışı, kârlılık ve gider oranları baz alınarak hesaplanan genel
        finansal sağlık skorunuz.
      </p>
    </div>
  );
}

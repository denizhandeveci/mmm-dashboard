"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Oca", gelir: 400000, gider: 240000 },
  { month: "Şub", gelir: 350000, gider: 260000 },
  { month: "Mar", gelir: 420000, gider: 280000 },
  { month: "Nis", gelir: 460000, gider: 300000 },
  { month: "May", gelir: 480000, gider: 310000 },
  { month: "Haz", gelir: 500000, gider: 320000 },
];

export default function IncomeExpenseAreaChart() {
  return (
    <div className="bg-white rounded-xl border p-4 h-72">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-sm font-semibold">Gelir / Gider Analizi</h2>
        <span className="text-xs text-slate-500">Son 6 ay</span>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorGelir" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorGider" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />

          <Area
            type="monotone"
            dataKey="gelir"
            stroke="#22c55e"
            fillOpacity={1}
            fill="url(#colorGelir)"
          />
          <Area
            type="monotone"
            dataKey="gider"
            stroke="#3b82f6"
            fillOpacity={1}
            fill="url(#colorGider)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

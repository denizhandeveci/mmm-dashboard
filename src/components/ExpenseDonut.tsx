"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Personel", value: 45 },
  { name: "Kira", value: 20 },
  { name: "Operasyon", value: 18 },
  { name: "Pazarlama", value: 10 },
  { name: "Diğer", value: 7 },
];

const COLORS = ["#3b82f6", "#6366f1", "#22c55e", "#f97316", "#e11d48"];

export default function ExpenseDonut() {
  return (
    <div className="bg-white rounded-xl border p-4 h-72">
      <h2 className="text-sm font-semibold mb-2">Gider Dağılımı</h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

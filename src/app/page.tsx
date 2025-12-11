import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import KpiCard from "@/components/KpiCard";
import IncomeExpenseAreaChart from "@/components/IncomeExpenseAreaChart";
import FinancialHealth from "@/components/FinancialHealth";
import MarketRates from "@/components/MarketRates";
import ExpenseDonut from "@/components/ExpenseDonut";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex">
      {/* Left: sidebar */}
      <Sidebar />

      {/* Right: main content */}
      <div className="flex-1 flex flex-col">
        {/* Top header */}
        <Header />

        {/* Page body */}
        <div className="flex-1 p-4 space-y-4">
          
          {/* KPI row */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              label="Net Nakit Akışı"
              value="₺120.500"
              change="+12%"
              positive
            />
            <KpiCard
              label="Brüt Kar Marjı"
              value="%32,1"
              change="+1,4%"
              positive
            />
            <KpiCard
              label="Ayllık Gelir"
              value="₺560.000"
              change="+8,3%"
              positive
            />
            <KpiCard
              label="Aylık Gider"
              value="₺439.500"
              change="-3,2%"
              positive={false}
            />
          </section>

          {/* Charts row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left: area chart */}
            <div className="lg:col-span-2">
              <IncomeExpenseAreaChart />
            </div>

            {/* Right: financial health + live FX */}
            <div className="space-y-4">
              <FinancialHealth />
              <MarketRates />
            </div>
          </section>

          {/* Donut chart row */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ExpenseDonut />
            {/* Right side empty for layout balance */}
            <div className="bg-white rounded-xl border p-4 text-sm text-slate-400 flex items-center justify-center">
              Ek grafik veya tablo eklemek için boş alan
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}



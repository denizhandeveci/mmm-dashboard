"use client";

import { useEffect, useState } from "react";

type RatesState = {
  usdTry?: number;
  eurTry?: number;
  date?: string;
  loading: boolean;
  error?: string;
};

export default function MarketRates() {
  const [state, setState] = useState<RatesState>({
    loading: true,
  });

  useEffect(() => {
    async function fetchRates() {
      try {
        // 1 USD -> TRY, EUR
        const resUsd = await fetch(
          "https://api.frankfurter.app/latest?from=USD&to=TRY,EUR"
        );
        if (!resUsd.ok) throw new Error("API error");
        const dataUsd = await resUsd.json();

        // 1 EUR -> TRY
        const resEur = await fetch(
          "https://api.frankfurter.app/latest?from=EUR&to=TRY"
        );
        if (!resEur.ok) throw new Error("API error");
        const dataEur = await resEur.json();

        setState({
          loading: false,
          usdTry: dataUsd.rates.TRY,
          eurTry: dataEur.rates.TRY,
          date: dataUsd.date,
        });
      } catch (err) {
        setState({
          loading: false,
          error: "Piyasa verileri alınamadı.",
        });
      }
    }

    fetchRates();
  }, []);

  if (state.loading) {
    return (
      <div className="bg-white rounded-xl border p-4">
        <h2 className="text-sm font-semibold mb-2">Canlı Piyasa Verileri</h2>
        <p className="text-xs text-slate-500">Yükleniyor...</p>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="bg-white rounded-xl border p-4">
        <h2 className="text-sm font-semibold mb-2">Canlı Piyasa Verileri</h2>
        <p className="text-xs text-red-500">{state.error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border p-4 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold">Canlı Piyasa Verileri</h2>
        {state.date && (
          <span className="text-xs text-slate-500">Tarih: {state.date}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="p-3 rounded-lg bg-slate-50 flex flex-col gap-1">
          <span className="text-xs text-slate-500">USD / TRY</span>
          <span className="text-lg font-semibold">
            {state.usdTry?.toFixed(2)}
          </span>
        </div>

        <div className="p-3 rounded-lg bg-slate-50 flex flex-col gap-1">
          <span className="text-xs text-slate-500">EUR / TRY</span>
          <span className="text-lg font-semibold">
            {state.eurTry?.toFixed(2)}
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Veriler Frankfurter API üzerinden örnek olarak çekilmektedir.
      </p>
    </div>
  );
}

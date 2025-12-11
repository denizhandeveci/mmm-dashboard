export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4 px-4 py-3 border-b bg-white">
      {/* Left: title & subtitle */}
      <div className="flex flex-col gap-1">
        <h1 className="text-lg md:text-2xl font-semibold">Finansal Özet</h1>
        <p className="text-xs md:text-sm text-slate-500">
          KOBİ finansal sağlığınızın genel görünümü
        </p>
      </div>

      {/* Right: search + notification + profile */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center bg-slate-50 px-3 py-2 rounded-lg border text-sm">
          <input
            type="text"
            placeholder="Ara..."
            className="bg-transparent outline-none text-sm"
          />
        </div>

        <button className="h-9 w-9 rounded-full border flex items-center justify-center">
          🔔
        </button>

        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-slate-200" />
          <div className="hidden md:block text-sm">
            <div className="font-medium">Ahmet Yılmaz</div>
            <div className="text-xs text-slate-500">Finans Direktörü</div>
          </div>
        </div>
      </div>
    </header>
  );
}

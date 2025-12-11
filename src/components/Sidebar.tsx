export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-60 bg-white border-r border-slate-200 p-4">
      <div className="text-xl font-semibold mb-8">MMM</div>

      <nav className="space-y-2 text-sm">
        <button className="w-full text-left px-3 py-2 rounded-lg bg-slate-100 font-medium">
          Dashboard
        </button>
        <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50">
          Transactions
        </button>
        <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50">
          Reports
        </button>
        <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50">
          Settings
        </button>
      </nav>

      <div className="mt-auto text-xs text-slate-400">
        © {new Date().getFullYear()} Machine Makes Money
      </div>
    </aside>
  );
}

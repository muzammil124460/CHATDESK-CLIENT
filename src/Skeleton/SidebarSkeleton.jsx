
const SidebarSkeleton = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-white/[0.07] bg-[#151E32] animate-pulse lg:static lg:z-0">

      {/* Logo */}
      <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-white/[0.07] px-5">
        <div className="w-10 h-10 rounded-xl bg-slate-700/70" />
        <div>
          <div className="h-5 w-28 rounded bg-slate-700/70 mb-2" />
          <div className="h-2 w-20 rounded bg-slate-800" />
        </div>
      </div>

      {/* New Chat */}
      <div className="px-4 pt-5">
        <div className="h-12 w-full rounded-xl bg-indigo-400/20" />
      </div>

      {/* Search */}
      <div className="px-4 pt-5">
        <div className="h-11 w-full rounded-xl border border-white/[0.07] bg-slate-800/60" />
      </div>

      {/* Chat History */}
      <div className="mt-7 flex-1 overflow-hidden px-3">

        <div className="mb-4 flex items-center justify-between px-2">
          <div className="h-3 w-24 rounded bg-slate-700/70" />
          <div className="h-5 w-8 rounded bg-slate-800" />
        </div>

        <div className="space-y-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl px-3 py-3"
            >
              <div className="h-4 w-4 shrink-0 rounded bg-slate-700/70" />
              <div
                className={`h-3 rounded bg-slate-700/60 ${
                  item % 2 === 0 ? "w-32" : "w-44"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="shrink-0 border-t border-white/[0.07] p-4">

        {/* Settings */}
        <div className="mb-3 flex items-center gap-3 px-3 py-2.5">
          <div className="h-4 w-4 rounded bg-slate-700/70" />
          <div className="h-3 w-16 rounded bg-slate-700/60" />
        </div>

        {/* Account */}
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0B1120]/60 p-3">
          <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-700/70" />

          <div className="flex-1">
            <div className="h-3 w-20 rounded bg-slate-700/70 mb-2" />
            <div className="h-2 w-24 rounded bg-slate-800" />
          </div>

          <div className="h-4 w-4 rounded bg-slate-700/60" />
        </div>
      </div>

    </aside>
  );
};

export default SidebarSkeleton;

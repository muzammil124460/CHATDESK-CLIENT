
const SettingsSkeleton = () => {
  return (
    <div className="w-full max-w-4xl h-[min(680px,90vh)] bg-[#151E32] border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden flex flex-col sm:flex-row animate-pulse">

      {/* Sidebar */}
      <aside className="w-full sm:w-64 bg-[#10192B] border-b sm:border-b-0 sm:border-r border-white/[0.07] p-4 sm:p-5 shrink-0">

        {/* Heading */}
        <div className="mb-7">
          <div className="h-5 w-24 bg-slate-700/70 rounded-md mb-2" />
          <div className="h-3 w-36 bg-slate-800 rounded-md" />
        </div>

        {/* Tabs */}
        <div className="flex sm:flex-col gap-3 overflow-hidden">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-center gap-3 px-3 py-2.5">
              <div className="w-4 h-4 rounded bg-slate-700/70 shrink-0" />
              <div className="h-3 w-20 bg-slate-700/60 rounded-md" />
            </div>
          ))}
        </div>

        {/* Security box */}
        <div className="hidden sm:block mt-auto pt-8">
          <div className="p-3 rounded-xl bg-white/[0.035] border border-white/[0.06]">
            <div className="h-3 w-32 bg-slate-700/70 rounded mb-3" />
            <div className="h-3 w-full bg-slate-800 rounded mb-2" />
            <div className="h-3 w-3/4 bg-slate-800 rounded" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="px-5 sm:px-7 py-5 border-b border-white/[0.07]">
          <div className="h-4 w-28 bg-slate-700/70 rounded mb-3" />
          <div className="h-3 w-52 bg-slate-800 rounded" />
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">

          <div className="h-4 w-36 bg-slate-700/70 rounded mb-6" />

          {/* Integration cards */}
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between gap-3 p-4 rounded-xl border border-white/[0.07] bg-[#0B1120]/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-700/60" />

                  <div className="flex-1">
                    <div className="h-3 w-24 bg-slate-700/70 rounded mb-2" />
                    <div className="h-2.5 w-40 max-w-full bg-slate-800 rounded" />
                  </div>
                </div>

                <div className="w-24 h-8 shrink-0 rounded-lg bg-slate-700/60" />
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
};

export default SettingsSkeleton;

const NAV_ITEMS = [
  { label: "Command Hub", active: true },
  { label: "Content Calendar", active: false },
  { label: "Audience Signals", active: false },
  { label: "Inbox", active: false },
  { label: "Reports", active: false },
  { label: "Integrations", active: false },
];

const WORKFLOW_TAGS = ["Product Launch", "Creator Collab", "UGC Sprint", "Weekly Highlights"];

export const Sidebar = () => (
  <aside className="flex h-full w-64 flex-col justify-between border-r border-white/10 bg-slate-950/40 px-6 py-8">
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-wider text-white/40">Navigation</p>
        <nav className="mt-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              className={`w-full rounded-xl px-4 py-2 text-left text-sm font-medium ${
                item.active
                  ? "bg-white text-slate-900"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-white/40">Suggested Workflows</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {WORKFLOW_TAGS.map((tag) => (
            <span
              key={tag}
              className="truncate rounded-lg border border-white/10 px-3 py-2 text-xs text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white/80">
      <p className="text-sm font-medium">Automation Score</p>
      <p className="mt-2 text-3xl font-semibold text-white">89%</p>
      <p className="mt-2 text-xs leading-5 text-white/60">
        Upgrade to sync outbound messages and coordinate with your community managers in real time.
      </p>
      <button className="mt-4 w-full rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-200">
        Unlock Agent
      </button>
    </div>
  </aside>
);

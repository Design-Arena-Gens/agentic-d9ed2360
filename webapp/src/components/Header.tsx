export const Header = () => (
  <header className="flex items-center justify-between border-b border-white/10 px-10 py-6 backdrop-blur">
    <div className="flex flex-col gap-1">
      <h1 className="text-2xl font-semibold text-white">PulsePilot Social OS</h1>
      <p className="text-sm text-white/60">
        Automate multichannel storytelling, scheduling, and engagement.
      </p>
    </div>
    <div className="flex items-center gap-4">
      <button className="rounded-full border border-white/20 px-4 py-2 text-sm text-white hover:border-white/40 hover:bg-white/10">
        Workflow Library
      </button>
      <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200">
        Create Campaign
      </button>
    </div>
  </header>
);

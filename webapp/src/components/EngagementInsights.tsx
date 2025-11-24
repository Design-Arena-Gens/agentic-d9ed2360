import { EngagementSnapshot } from "@/types";
import { ArrowTrendingUpIcon } from "@heroicons/react/24/outline";

interface Props {
  snapshots: EngagementSnapshot[];
}

const heatForRate = (rate: number) => {
  if (rate >= 4) return "bg-emerald-400/20 text-emerald-100 border-emerald-300/60";
  if (rate >= 3) return "bg-amber-400/10 text-amber-100 border-amber-200/40";
  return "bg-rose-400/10 text-rose-100 border-rose-200/30";
};

export const EngagementInsights = ({ snapshots }: Props) => (
  <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/40">
    <div className="flex items-start justify-between">
      <div>
        <h2 className="text-xl font-semibold text-white">Engagement Intelligence</h2>
        <p className="mt-1 text-sm text-white/60">
          Monitor velocity, response health, and what&apos;s resonating across every channel.
        </p>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1 text-xs text-emerald-100">
        <ArrowTrendingUpIcon className="h-4 w-4" />
        +18% week over week
      </div>
    </div>

    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {snapshots.map((snapshot) => (
        <article
          key={snapshot.platform}
          className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
        >
          <header className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">{snapshot.platform}</h3>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${heatForRate(snapshot.avgEngagementRate)}`}
            >
              {snapshot.avgEngagementRate}% avg CTR
            </span>
          </header>
          <dl className="mt-4 space-y-3 text-sm text-white/70">
            <div className="flex items-center justify-between">
              <dt>Posts scheduled</dt>
              <dd className="font-semibold text-white">{snapshot.postsThisWeek}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Best hour</dt>
              <dd className="font-semibold text-white">
                {snapshot.bestPostingHour}:00
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Response time</dt>
              <dd className="font-semibold text-white">
                {snapshot.responseTimeMinutes} mins
              </dd>
            </div>
          </dl>
          <div className="mt-4 rounded-xl border border-dashed border-white/10 bg-white/5 p-3 text-xs text-white/60">
            <p>Top hashtag</p>
            <p className="mt-1 font-semibold text-white">{snapshot.topHashtag}</p>
          </div>
          <div className="mt-4">
            <p className="text-xs uppercase tracking-wide text-white/50">Momentum</p>
            <div className="mt-2 flex h-14 items-end gap-1 rounded-xl border border-white/10 bg-white/5 p-2">
              {[...Array(7).keys()].map((index) => {
                const height =
                  ((Math.sin(index + snapshot.avgEngagementRate) + 1) / 2) * 100;
                return (
                  <div
                    key={index}
                    className="flex-1 rounded-full bg-gradient-to-t from-emerald-400/10 to-emerald-400/60"
                    style={{ height: `${Math.max(12, height)}%` }}
                  />
                );
              })}
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

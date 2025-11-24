import { useMemo, useState } from "react";
import { PlatformBadge } from "@/components/PlatformBadge";
import { countdownLabel, formatDateTime, upcomingBuckets } from "@/lib/date-utils";
import { GeneratedAsset, Platform, ScheduledPost } from "@/types";
import { CalendarDaysIcon, ClockIcon } from "@heroicons/react/24/outline";

interface Props {
  generated: GeneratedAsset[];
  scheduled: ScheduledPost[];
  onSchedule: (
    asset: GeneratedAsset,
    scheduledFor: string,
    primaryPlatform: Platform,
    crossPlatforms: Platform[],
  ) => void;
}

const PLATFORM_ORDER: Platform[] = ["Instagram", "Facebook", "Pinterest"];

const createDefaultScheduled = () =>
  new Date(Date.now() + 2 * 3600 * 1000).toISOString().slice(0, 16);

export const Scheduler = ({ generated, scheduled, onSchedule }: Props) => {
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [scheduledFor, setScheduledFor] = useState(() => createDefaultScheduled());
  const [primaryPlatform, setPrimaryPlatform] = useState<Platform>("Instagram");
  const [crossPlatforms, setCrossPlatforms] = useState<Platform[]>(["Facebook"]);

  const selectedAsset = useMemo(
    () => generated.find((item) => item.id === selectedAssetId) ?? generated[0] ?? null,
    [generated, selectedAssetId],
  );

  const timelineColumns = useMemo(() => {
    const grouped: Record<string, ScheduledPost[]> = {
      "Next 24h": [],
      "Next 3 days": [],
      "Next 7 days": [],
      Later: [],
      Past: [],
    };
    scheduled.forEach((item) => {
      grouped[upcomingBuckets(item.scheduledFor)].push(item);
    });
    return grouped;
  }, [scheduled]);

  const toggleCrossPost = (platform: Platform) => {
    setCrossPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((item) => item !== platform)
        : [...prev, platform],
    );
  };

  const selectPrimary = (platform: Platform) => {
    setPrimaryPlatform(platform);
    setCrossPlatforms((prev) => prev.filter((item) => item !== platform));
  };

  const handleSchedule = () => {
    if (!selectedAsset || !scheduledFor) return;
    const sanitizedCross = Array.from(new Set(crossPlatforms)).filter(
      (platform) => platform !== primaryPlatform,
    );
    const iso = new Date(scheduledFor).toISOString();
    onSchedule(selectedAsset, iso, primaryPlatform, sanitizedCross);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/40">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Multichannel Scheduler</h2>
          <p className="mt-1 text-sm text-white/60">
            Drag-ready posts with platform context, timezone aware delivery, and cross-posting logic baked in.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1 text-xs text-emerald-200/80">
          <CalendarDaysIcon className="h-4 w-4" />
          Smart cadence optimized
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px,1fr]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
          <h3 className="text-xs uppercase tracking-wide text-white/50">Schedule Draft</h3>

          <div className="mt-3 space-y-3">
            <label className="block">
              <span className="text-xs text-white/50">Scheduled for</span>
              <input
                type="datetime-local"
                value={scheduledFor}
                onChange={(event) => setScheduledFor(event.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-white/40 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs text-white/50">Primary platform</span>
              <div className="mt-2 flex gap-2">
                {PLATFORM_ORDER.map((platform) => (
                  <button
                    key={platform}
                    onClick={() => selectPrimary(platform)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                      primaryPlatform === platform
                        ? "border-white bg-white text-slate-900"
                        : "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </label>
            <div>
              <span className="text-xs text-white/50">Cross-post channels</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {PLATFORM_ORDER.map((platform) => (
                  <button
                    key={platform}
                    onClick={() => toggleCrossPost(platform)}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      crossPlatforms.includes(platform)
                        ? "border-emerald-300 bg-emerald-300/20 text-emerald-100"
                        : "border-white/20 text-white/60 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs text-white/50">Select asset</span>
              <div className="mt-2 space-y-2">
                {generated.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedAssetId(item.id)}
                    className={`w-full rounded-xl border px-3 py-2 text-left text-sm ${
                      (selectedAsset?.id ?? "") === item.id
                        ? "border-white bg-white text-slate-900"
                        : "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {item.title}
                    <span className="mt-1 block text-xs text-white/50">
                      {item.platformMix.join(" • ")}
                    </span>
                  </button>
                ))}
                {generated.length === 0 && (
                  <p className="rounded-lg border border-dashed border-white/20 px-3 py-6 text-center text-xs text-white/40">
                    Generate assets to schedule them instantly.
                  </p>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleSchedule}
            className="mt-4 w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:from-cyan-300 hover:to-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={!selectedAsset}
          >
            Queue Post
          </button>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wide text-white/50">Upcoming timeline</p>
              <div className="flex items-center gap-1 text-xs text-emerald-200/80">
                <ClockIcon className="h-3.5 w-3.5" />
                Slots synced
              </div>
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {Object.entries(timelineColumns).map(([bucket, posts]) => (
                <div key={bucket}>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                    {bucket}
                  </p>
                  <div className="mt-2 space-y-2">
                    {posts.length === 0 && (
                      <p className="rounded-lg border border-dashed border-white/10 px-3 py-6 text-center text-xs text-white/30">
                        No posts yet.
                      </p>
                    )}
                    {posts.map((item) => (
                      <article
                        key={`${item.id}-${item.scheduledFor}`}
                        className="rounded-xl border border-white/10 bg-white/5 p-3"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 text-white/80">
                            <PlatformBadge platform={item.primaryPlatform} />
                            {formatDateTime(item.scheduledFor)}
                          </div>
                          <span className="text-emerald-200/70">{countdownLabel(item.scheduledFor)}</span>
                        </div>
                        <h4 className="mt-2 text-sm font-semibold text-white">{item.title}</h4>
                        <p className="mt-1 line-clamp-3 text-xs text-white/60">
                          {item.caption}
                        </p>
                        {item.crossPostPlatforms.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {item.crossPostPlatforms.map((platform) => (
                              <span
                                key={`${item.id}-${platform}`}
                                className="rounded-full bg-white/10 px-2 py-1 text-[10px] uppercase tracking-wide text-white/60"
                              >
                                + {platform}
                              </span>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedAsset && (
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-4">
              <p className="text-xs uppercase tracking-wide text-white/50">Preview</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{selectedAsset.title}</h3>
              <p className="mt-2 whitespace-pre-line text-sm text-white/70">{selectedAsset.caption}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-emerald-200/80">
                {selectedAsset.hashtags.slice(0, 6).map((tag) => (
                  <span key={tag} className="rounded-full bg-emerald-400/20 px-3 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

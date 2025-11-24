import { useState } from "react";
import { PlatformBadge } from "@/components/PlatformBadge";
import { generateHashtags } from "@/lib/content-generator";
import { ContentCategory, GeneratedAsset, Platform } from "@/types";
import { ChevronRightIcon, SparklesIcon } from "@heroicons/react/24/outline";

interface Props {
  onGenerate: (
    category: ContentCategory,
    topic: string,
    tone: string,
    platforms: Platform[],
  ) => GeneratedAsset[];
  onAutoGenerate: (platforms: Platform[]) => GeneratedAsset[];
  generated: GeneratedAsset[];
}

const CATEGORIES: ContentCategory[] = [
  "Lifestyle",
  "Travel",
  "Food",
  "Fitness",
  "Ecommerce",
  "Education",
  "Technology",
];

const PLATFORMS: Platform[] = ["Instagram", "Facebook", "Pinterest"];

const TONES = ["Bold", "Playful", "Data-backed", "Minimal", "High-energy", "Cinematic"];

export const ContentGenerator = ({ onGenerate, onAutoGenerate, generated }: Props) => {
  const [category, setCategory] = useState<ContentCategory>("Lifestyle");
  const [topic, setTopic] = useState("Mindful Studio Reset");
  const [tone, setTone] = useState("Bold");
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([
    "Instagram",
    "Facebook",
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  const togglePlatform = (platform: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform],
    );
  };

  const handleGenerate = (auto = false) => {
    setIsGenerating(true);
    setTimeout(() => {
      if (auto) {
        onAutoGenerate(selectedPlatforms);
      } else {
        onGenerate(category, topic, tone, selectedPlatforms);
      }
      setIsGenerating(false);
    }, 320);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/40">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Creative Autopilot</h2>
          <p className="mt-1 text-sm text-white/60">
            Generate platform-ready assets in one tap, optimized for timing, tone, and engagement.
          </p>
        </div>
        <button
          onClick={() => handleGenerate(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:from-amber-300 hover:to-rose-400 disabled:opacity-70"
          disabled={isGenerating}
        >
          <SparklesIcon className="h-4 w-4" />
          Auto-draft 3 Posts
        </button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="text-xs uppercase tracking-wide text-white/50">Category</h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-lg px-3 py-2 text-sm ${
                  category === item
                    ? "bg-white text-slate-900"
                    : "bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="text-xs uppercase tracking-wide text-white/50">Primary Topic</h3>
          <textarea
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Describe the story you want to tell..."
            rows={4}
            className="mt-3 h-full w-full rounded-lg border border-white/10 bg-slate-950/60 p-3 text-sm text-white placeholder-white/40 focus:border-white/30 focus:outline-none"
          />
          <p className="mt-2 text-xs text-white/50">
            Suggest a hook, transformation, or offer. The generator blends it with trending high-performing angles.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="text-xs uppercase tracking-wide text-white/50">Tone</h3>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {TONES.map((preset) => (
              <button
                key={preset}
                onClick={() => setTone(preset)}
                className={`rounded-lg px-3 py-2 text-sm ${
                  tone === preset
                    ? "bg-white text-slate-900"
                    : "bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <h3 className="text-xs uppercase tracking-wide text-white/50">Channels</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {PLATFORMS.map((platform) => (
              <button
                key={platform}
                onClick={() => togglePlatform(platform)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                  selectedPlatforms.includes(platform)
                    ? "border-white bg-white text-slate-900"
                    : "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
                }`}
              >
                <PlatformBadge platform={platform} />
                {platform}
              </button>
            ))}
          </div>
          <button
            onClick={() => handleGenerate()}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 disabled:opacity-70"
            disabled={isGenerating}
          >
            Generate Draft Set
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {generated.length > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Suggested Assets
            </h3>
            <p className="text-xs text-white/50">
              Hashtags tuned to this category: {generateHashtags(category, topic, 3).join(" • ")}
            </p>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {generated.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                  <div className="flex gap-1">
                    {item.platformMix.map((platform) => (
                      <PlatformBadge key={platform} platform={platform} />
                    ))}
                  </div>
                </div>
                <p className="line-clamp-5 text-sm leading-5 text-white/70 whitespace-pre-line">
                  {item.caption}
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-emerald-300/80">
                  {item.hashtags.slice(0, 5).map((tag) => (
                    <span key={tag} className="rounded-full bg-emerald-400/10 px-3 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-white/60">
                  <p className="font-medium text-white">Media Direction</p>
                  <p className="mt-1 text-white/70">{item.inspiration}</p>
                  <p className="mt-2 text-white/50">
                    Format focus: {item.recommendedMedia}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

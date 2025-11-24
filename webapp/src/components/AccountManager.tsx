import { useState } from "react";
import { PlatformBadge } from "@/components/PlatformBadge";
import { ContentCategory, Platform, SocialAccount } from "@/types";
import { LinkIcon, NoSymbolIcon, PlusIcon } from "@heroicons/react/24/outline";

interface Props {
  accounts: SocialAccount[];
  onAddAccount: (
    platform: Platform,
    handle: string,
    categories: ContentCategory[],
  ) => void;
  onToggleConnection: (id: string) => void;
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

export const AccountManager = ({
  accounts,
  onAddAccount,
  onToggleConnection,
}: Props) => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>("Instagram");
  const [handle, setHandle] = useState("@yourhandle");
  const [selectedCategories, setSelectedCategories] = useState<ContentCategory[]>([
    "Lifestyle",
  ]);

  const toggleCategory = (category: ContentCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
  };

  const handleSubmit = () => {
    onAddAccount(selectedPlatform, handle, selectedCategories);
    setHandle("@yourhandle");
    setSelectedCategories(["Lifestyle"]);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/40">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Account Control Center</h2>
          <p className="mt-1 text-sm text-white/60">
            Manage authenticated profiles, match categories, and keep connection health in check.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-1 text-xs text-blue-200/70">
          <LinkIcon className="h-4 w-4" />
          2 of 3 platforms synced
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px,1fr]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
          <p className="text-xs uppercase tracking-wide text-white/50">Connect new profile</p>
          <div className="mt-3 space-y-3">
            <div>
              <span className="text-xs text-white/60">Platform</span>
              <div className="mt-2 flex gap-2">
                {PLATFORMS.map((platform) => (
                  <button
                    key={platform}
                    onClick={() => setSelectedPlatform(platform)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                      selectedPlatform === platform
                        ? "border-white bg-white text-slate-900"
                        : "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>
            <label className="block">
              <span className="text-xs text-white/60">Handle or page name</span>
              <input
                value={handle}
                onChange={(event) => setHandle(event.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-white/40 focus:outline-none"
              />
            </label>
            <div>
              <span className="text-xs text-white/60">Primary categories</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => toggleCategory(category)}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      selectedCategories.includes(category)
                        ? "border-white bg-white text-slate-900"
                        : "border-white/20 text-white/60 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:from-violet-300 hover:to-fuchsia-400"
          >
            <PlusIcon className="h-4 w-4" />
            Connect profile
          </button>
        </div>
        <div className="space-y-3">
          {accounts.map((account) => (
            <article
              key={account.id}
              className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 transition hover:border-white/30"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <PlatformBadge platform={account.platform} />
                    <h3 className="text-base font-semibold text-white">
                      {account.handle}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-white/50">
                    Focus: {account.categories.join(" • ")}
                  </p>
                </div>
                <button
                  onClick={() => onToggleConnection(account.id)}
                  className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                    account.connected
                      ? "bg-emerald-400/20 text-emerald-100"
                      : "bg-rose-400/10 text-rose-200/80"
                  }`}
                >
                  {account.connected ? (
                    <>
                      <LinkIcon className="h-3.5 w-3.5" />
                      Connected
                    </>
                  ) : (
                    <>
                      <NoSymbolIcon className="h-3.5 w-3.5" />
                      Needs auth
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-white/60">
                <span>
                  Health score <span className="ml-2 text-white font-semibold">{account.reachScore}</span>
                </span>
                <span>Suggested cadence: {account.platform === "Pinterest" ? "4/week" : "5/week"}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

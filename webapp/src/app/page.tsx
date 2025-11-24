"use client";

import { useEffect } from "react";
import { AccountManager } from "@/components/AccountManager";
import { ContentGenerator } from "@/components/ContentGenerator";
import { EngagementInsights } from "@/components/EngagementInsights";
import { Header } from "@/components/Header";
import { Scheduler } from "@/components/Scheduler";
import { Sidebar } from "@/components/Sidebar";
import { useSocialManager } from "@/hooks/useSocialManager";

export default function Home() {
  const {
    accounts,
    generatedAssets,
    scheduledPosts,
    snapshots,
    addAccount,
    toggleConnection,
    generateContent,
    quickInspire,
    schedulePost,
    hydrateDemo,
  } = useSocialManager();

  useEffect(() => {
    hydrateDemo();
  }, [hydrateDemo]);

  return (
    <main className="flex min-h-screen gap-10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 py-8">
      <Sidebar />
      <div className="flex w-full max-w-6xl flex-col gap-6">
        <Header />
        <div className="grid gap-6">
          <ContentGenerator
            onGenerate={generateContent}
            onAutoGenerate={quickInspire}
            generated={generatedAssets}
          />
          <Scheduler
            generated={generatedAssets}
            scheduled={scheduledPosts}
            onSchedule={schedulePost}
          />
          <AccountManager
            accounts={accounts}
            onAddAccount={addAccount}
            onToggleConnection={toggleConnection}
          />
          <EngagementInsights snapshots={snapshots} />
        </div>
      </div>
    </main>
  );
}

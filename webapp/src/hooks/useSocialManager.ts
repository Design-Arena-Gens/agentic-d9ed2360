import { useCallback, useMemo, useState } from "react";
import { generateAsset, generateBatch } from "@/lib/content-generator";
import { countdownLabel } from "@/lib/date-utils";
import {
  ContentCategory,
  EngagementSnapshot,
  GeneratedAsset,
  Platform,
  ScheduledPost,
  SocialAccount,
} from "@/types";

const DEFAULT_ACCOUNTS: SocialAccount[] = [
  {
    id: "acct-ig-1",
    platform: "Instagram",
    handle: "@northstudio",
    connected: true,
    categories: ["Lifestyle", "Ecommerce"],
    reachScore: 82,
  },
  {
    id: "acct-fb-1",
    platform: "Facebook",
    handle: "North Studio Collective",
    connected: true,
    categories: ["Education", "Technology"],
    reachScore: 74,
  },
  {
    id: "acct-pin-1",
    platform: "Pinterest",
    handle: "@northstudioideas",
    connected: false,
    categories: ["Travel", "Lifestyle", "Food"],
    reachScore: 63,
  },
];

const DEFAULT_TOPICS: Record<ContentCategory, string[]> = {
  Lifestyle: ["Mindful Morning Blueprint", "Sunday Reset Rituals"],
  Travel: ["Barcelona Rooftop Guide", "Lisbon Hidden Cafes"],
  Food: ["Plant-Forward Brunch", "Zero-Waste Meal Prep"],
  Fitness: ["Mobility Flow Map", "Strength Ladder"],
  Ecommerce: ["Creator Pack Drop", "Holiday Conversion Boost"],
  Education: ["Creator Funnel Crash Course", "Microlearning Sprint"],
  Technology: ["AI Content Stack", "Automation Blueprint"],
};

const randomPick = <T,>(items: T[]) =>
  items[Math.floor(Math.random() * items.length)];

const samplePerformance = () => ({
  impressions: 2500 + Math.floor(Math.random() * 12000),
  likes: 300 + Math.floor(Math.random() * 1800),
  comments: 12 + Math.floor(Math.random() * 130),
  saves: 24 + Math.floor(Math.random() * 90),
  clickThroughRate: Number((2 + Math.random() * 3).toFixed(2)),
});

const stringScore = (input: string) =>
  input.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);

const computeResponseTime = (posts: ScheduledPost[], platform: Platform) => {
  if (posts.length === 0) return 58;
  const seed = posts.reduce(
    (acc, post, index) =>
      acc +
      stringScore(post.id + post.scheduledFor) * (index + 1) +
      stringScore(post.primaryPlatform),
    stringScore(platform),
  );
  return 35 + (seed % 45);
};

export const useSocialManager = () => {
  const [accounts, setAccounts] = useState<SocialAccount[]>(DEFAULT_ACCOUNTS);
  const [generatedAssets, setGeneratedAssets] = useState<GeneratedAsset[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>([]);

  const snapshots: EngagementSnapshot[] = useMemo(() => {
    const byPlatform: Record<Platform, ScheduledPost[]> = {
      Instagram: [],
      Facebook: [],
      Pinterest: [],
    };
    scheduledPosts.forEach((post) => {
      byPlatform[post.primaryPlatform].push(post);
    });

    const hashtagByPlatform: Record<Platform, string> = {
      Instagram: "#creatorhacks",
      Facebook: "#communitypulse",
      Pinterest: "#pinworthyideas",
    };

    return (Object.keys(byPlatform) as Platform[]).map((platform) => {
      const posts = byPlatform[platform];
      const avgEngagement =
        posts.reduce((acc, cur) => acc + cur.performance.clickThroughRate, 0) /
        (posts.length || 1);
      const post = posts[0];
      return {
        platform,
        postsThisWeek: posts.length,
        avgEngagementRate: Number(avgEngagement.toFixed(2)),
        bestPostingHour: post
          ? new Date(post.scheduledFor).getHours().toString().padStart(2, "0")
          : "13",
        topHashtag: hashtagByPlatform[platform],
        responseTimeMinutes: computeResponseTime(posts, platform),
      };
    });
  }, [scheduledPosts]);

  const addAccount = useCallback(
    (platform: Platform, handle: string, categories: ContentCategory[]) => {
      setAccounts((prev) => [
        ...prev,
        {
          id: `acct-${platform}-${prev.length + 1}`,
          platform,
          handle,
          connected: true,
          categories,
          reachScore: 50 + Math.floor(Math.random() * 30),
        },
      ]);
    },
    [],
  );

  const toggleConnection = useCallback((id: string) => {
    setAccounts((prev) =>
      prev.map((acct) =>
        acct.id === id ? { ...acct, connected: !acct.connected } : acct,
      ),
    );
  }, []);

  const generateContent = useCallback(
    (category: ContentCategory, topic: string, tone: string, platforms: Platform[]) => {
      const batch = generateBatch(category, topic, tone, platforms, 3);
      setGeneratedAssets(batch);
      return batch;
    },
    [],
  );

  const quickInspire = useCallback(
    (platforms: Platform[]) => {
      const category =
        (Object.keys(DEFAULT_TOPICS) as ContentCategory[])[
          Math.floor(Math.random() * Object.keys(DEFAULT_TOPICS).length)
        ];
      const topic = randomPick(DEFAULT_TOPICS[category]);
      const tone = ["bold", "playful", "data-backed", "minimal"][Math.floor(Math.random() * 4)];
      return generateContent(category, topic, tone, platforms);
    },
    [generateContent],
  );

  const schedulePost = useCallback(
    (asset: GeneratedAsset, scheduledFor: string, primaryPlatform: Platform, crossPostPlatforms: Platform[]) => {
      const scheduled: ScheduledPost = {
        ...asset,
        scheduledFor,
        primaryPlatform,
        crossPostPlatforms,
        status: countdownLabel(scheduledFor) === "Ready to publish" ? "Needs Attention" : "Scheduled",
        performance: samplePerformance(),
      };
      setScheduledPosts((prev) =>
        [...prev, scheduled].sort(
          (a, b) =>
            new Date(a.scheduledFor).getTime() -
            new Date(b.scheduledFor).getTime(),
        ),
      );
    },
    [],
  );

  const hydrateDemo = useCallback(() => {
    const seed: ScheduledPost[] = [];
    accounts
      .filter((acct) => acct.connected)
      .forEach((acct, index) => {
        const category = acct.categories[0] ?? "Lifestyle";
        const topic = randomPick(DEFAULT_TOPICS[category]);
        const tone = ["bold", "playful", "data-backed", "warm"][index % 4];
        const asset = generateAsset(category, topic, tone, [acct.platform]);
        seed.push({
          ...asset,
          scheduledFor: new Date(Date.now() + (index + 1) * 3600 * 1000).toISOString(),
          primaryPlatform: acct.platform,
          crossPostPlatforms: accounts
            .filter(
              (other) =>
                other.platform !== acct.platform && other.connected && other.id !== acct.id,
            )
            .slice(0, 2)
            .map((other) => other.platform),
          status: "Scheduled",
          performance: samplePerformance(),
        });
      });
    setScheduledPosts(seed);
    setGeneratedAssets(seed.slice(0, 3));
  }, [accounts]);

  return {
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
  };
};

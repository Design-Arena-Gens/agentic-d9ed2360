export type Platform = "Instagram" | "Facebook" | "Pinterest";

export type ContentCategory =
  | "Lifestyle"
  | "Travel"
  | "Food"
  | "Fitness"
  | "Ecommerce"
  | "Education"
  | "Technology";

export interface SocialAccount {
  id: string;
  platform: Platform;
  handle: string;
  connected: boolean;
  categories: ContentCategory[];
  reachScore: number;
}

export interface GeneratedAsset {
  id: string;
  title: string;
  caption: string;
  hashtags: string[];
  inspiration: string;
  recommendedMedia: string;
  category: ContentCategory;
  platformMix: Platform[];
}

export interface ScheduledPost extends GeneratedAsset {
  scheduledFor: string;
  primaryPlatform: Platform;
  crossPostPlatforms: Platform[];
  status: "Draft" | "Scheduled" | "Posted" | "Needs Attention";
  performance: {
    impressions: number;
    likes: number;
    comments: number;
    saves: number;
    clickThroughRate: number;
  };
}

export interface EngagementSnapshot {
  platform: Platform;
  postsThisWeek: number;
  avgEngagementRate: number;
  bestPostingHour: string;
  topHashtag: string;
  responseTimeMinutes: number;
}

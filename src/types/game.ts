export type PartnerId = "mochi" | "pudding" | "master";

export type PartnerMood = "idle" | "happy" | "sad";

export type QuestCategory = "weeding" | "subjugation";

export interface TodoItem {
  id: string;
  title: string;
  category: QuestCategory;
  dueDate: string | null; // YYYY-MM-DD
  isCompleted: boolean;
  rewardClaimed: boolean;
  completedAt: string | null;
  createdAt: string;
}

export type RewardType = "custom" | "snack";

export interface RewardItem {
  id: string;
  title: string;
  cost: number;
  rewardType: RewardType;
  intimacyGain?: number;
  emoji?: string;
}

export interface RewardLog {
  id: string;
  rewardId: string | null;
  titleSnapshot: string;
  costSpent: number;
  purchasedAt: string;
}

export interface RankInfo {
  tier: string;
  code: string;
  minCompleted: number;
  minCoins: number;
}

export interface PartnerMeta {
  id: PartnerId;
  name: string;
  title: string;
  skillName: string;
  skillDesc: string;
  accentColor: string;
  bgColor: string;
}

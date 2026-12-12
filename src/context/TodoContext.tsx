"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  PartnerId,
  PartnerMeta,
  PartnerMood,
  QuestCategory,
  RankInfo,
  RewardItem,
  RewardLog,
  TodoItem,
} from "@/types/game";

export const PARTNERS: Record<PartnerId, PartnerMeta> = {
  mochi: {
    id: "mochi",
    name: "모찌",
    title: "성실한 숲속 햄스터",
    skillName: "꾸준함의 달인",
    skillDesc: "제초(일상) 퀘스트 최초 완료 3회 누적 시 +3코인 보너스",
    accentColor: "#0B8043",
    bgColor: "#D8F8E5",
  },
  pudding: {
    id: "pudding",
    name: "푸딩",
    title: "하이텐션 노란 귀 토끼",
    skillName: "텐션 폭발",
    skillDesc: "하루(00:00 기준) 할 일 3개 이상 최초 완료 시 10~30 랜덤 보너스",
    accentColor: "#9E5118",
    bgColor: "#FFD86B",
  },
  master: {
    id: "master",
    name: "마스터",
    title: "망토 두른 해달 멘토",
    skillName: "집중 공략",
    skillDesc: "토벌(집중) 퀘스트 최초 완료 시 기본 보수의 +20% (+10코인) 추가",
    accentColor: "#C93654",
    bgColor: "#FFE4E8",
  },
};

export const RANK_TIERS: RankInfo[] = [
  { tier: "견습생", code: "RNK-01", minCompleted: 0, minCoins: 0 },
  { tier: "초급 채집가", code: "RNK-02", minCompleted: 3, minCoins: 30 },
  { tier: "숙련 채집가", code: "RNK-03", minCompleted: 8, minCoins: 100 },
  { tier: "마스터 채집가", code: "RNK-04", minCompleted: 15, minCoins: 250 },
  { tier: "초급 토벌대원", code: "RNK-05", minCompleted: 25, minCoins: 500 },
  { tier: "최상위 랭커", code: "RNK-06", minCompleted: 40, minCoins: 1000 },
];

export const DEFAULT_SNACKS: RewardItem[] = [
  {
    id: "snack-parfait",
    title: "딸기 파르페",
    cost: 40,
    rewardType: "snack",
    intimacyGain: 15,
    emoji: "🍨",
  },
  {
    id: "snack-pudding",
    title: "특제 커스터드 푸딩",
    cost: 30,
    rewardType: "snack",
    intimacyGain: 10,
    emoji: "🍮",
  },
  {
    id: "snack-meat",
    title: "훈제 고기 꼬치",
    cost: 60,
    rewardType: "snack",
    intimacyGain: 25,
    emoji: "🍖",
  },
];

const INITIAL_TODOS: TodoItem[] = [
  {
    id: "todo-1",
    title: "책상 위 물건 정리하고 물 1L 마시기",
    category: "weeding",
    dueDate: null,
    isCompleted: false,
    rewardClaimed: false,
    completedAt: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: "todo-2",
    title: "오늘의 핵심 집중 과제 1시간 완수하기",
    category: "subjugation",
    dueDate: null,
    isCompleted: false,
    rewardClaimed: false,
    completedAt: null,
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_CUSTOM_REWARDS: RewardItem[] = [
  {
    id: "custom-1",
    title: "유튜브 1시간 자유 시청",
    cost: 100,
    rewardType: "custom",
    emoji: "📺",
  },
  {
    id: "custom-2",
    title: "치킨 시켜 먹기",
    cost: 300,
    rewardType: "custom",
    emoji: "🍗",
  },
];

interface PersistedState {
  coins: number;
  totalEarnedCoins: number;
  completedCount: number;
  selectedPartner: PartnerId;
  mochiStreak: number;
  puddingLastBonusDate: string | null;
  dailyClaimedCount: number;
  dailyClaimedDate: string | null;
  intimacy: Record<PartnerId, number>;
  todos: TodoItem[];
  customRewards: RewardItem[];
  rewardLogs: RewardLog[];
}

const STORAGE_KEY = "kusa-labor-state-v1";

function getLocalDateStr(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const DEFAULT_STATE: PersistedState = {
  coins: 50,
  totalEarnedCoins: 50,
  completedCount: 0,
  selectedPartner: "mochi",
  mochiStreak: 0,
  puddingLastBonusDate: null,
  dailyClaimedCount: 0,
  dailyClaimedDate: null,
  intimacy: { mochi: 10, pudding: 0, master: 0 },
  todos: INITIAL_TODOS,
  customRewards: INITIAL_CUSTOM_REWARDS,
  rewardLogs: [],
};

interface TodoContextValue extends PersistedState {
  hydrated: boolean;
  mood: PartnerMood;
  partnerMessage: string;
  currentRank: RankInfo;
  nextRank: RankInfo | null;
  addTodo: (title: string, category: QuestCategory, dueDate: string | null) => void;
  toggleTodo: (id: string) => { earned: number; bonusText: string | null };
  deleteTodo: (id: string) => void;
  selectPartner: (id: PartnerId) => void;
  addCustomReward: (title: string, cost: number) => void;
  deleteCustomReward: (id: string) => void;
  purchaseReward: (item: RewardItem) => boolean;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [isHappyFlash, setIsHappyFlash] = useState(false);
  const [customBannerMsg, setCustomBannerMsg] = useState<string | null>(null);
  const [todayStr, setTodayStr] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setState({ ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<PersistedState>) });
      }
    } catch {
      // ignore storage errors
    }
    setTodayStr(getLocalDateStr(new Date()));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state, hydrated]);

  const triggerHappy = (msg: string) => {
    setCustomBannerMsg(msg);
    setIsHappyFlash(true);
    setTimeout(() => {
      setIsHappyFlash(false);
    }, 3500);
  };

  const hasUrgentTodo = useMemo(() => {
    if (!todayStr) return false;
    return state.todos.some(
      (t) => !t.isCompleted && t.dueDate !== null && t.dueDate <= todayStr
    );
  }, [state.todos, todayStr]);

  const mood: PartnerMood = useMemo(() => {
    if (isHappyFlash) return "happy";
    if (hasUrgentTodo) return "sad";
    return "idle";
  }, [isHappyFlash, hasUrgentTodo]);

  const partnerMessage = useMemo(() => {
    if (customBannerMsg && isHappyFlash) return customBannerMsg;
    const p = state.selectedPartner;
    if (mood === "happy") {
      if (p === "mochi") return "해냈어! 오늘도 차근차근 잘 해내고 있어!";
      if (p === "pudding") return "최고야! 이 텐션 그대로 가자!";
      return "훌륭한 성과군. 파르페 한 잔의 여유를 즐겨도 좋겠어.";
    }
    if (mood === "sad") {
      if (p === "mochi") return "으으… 마감일이 다가온 할 일이 있어. 같이 해볼까?";
      if (p === "pudding") return "하품 나온다~ 오늘 마감인 퀘스트부터 치워버리자!";
      return "기한이 임박한 임무가 남아 있다. 집중력을 발휘할 때군.";
    }
    if (p === "mochi") return "오늘도 작은 제초부터 하나씩 시작해 보자.";
    if (p === "pudding") return "심심해~ 얼른 퀘스트 깨고 코인 모으자!";
    return "준비는 끝났다. 오늘의 토벌 목표를 확인하지.";
  }, [customBannerMsg, isHappyFlash, mood, state.selectedPartner]);

  const currentRank = useMemo(() => {
    let matched = RANK_TIERS[0];
    for (const r of RANK_TIERS) {
      if (state.completedCount >= r.minCompleted && state.totalEarnedCoins >= r.minCoins) {
        matched = r;
      }
    }
    return matched;
  }, [state.completedCount, state.totalEarnedCoins]);

  const nextRank = useMemo(() => {
    const idx = RANK_TIERS.findIndex((r) => r.code === currentRank.code);
    return idx >= 0 && idx < RANK_TIERS.length - 1 ? RANK_TIERS[idx + 1] : null;
  }, [currentRank]);

  const addTodo = (title: string, category: QuestCategory, dueDate: string | null) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const newTodo: TodoItem = {
      id: `todo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: trimmed,
      category,
      dueDate: dueDate || null,
      isCompleted: false,
      rewardClaimed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, todos: [newTodo, ...prev.todos] }));
  };

  const toggleTodo = (id: string) => {
    let earned = 0;
    let bonusText: string | null = null;

    setState((prev) => {
      const target = prev.todos.find((t) => t.id === id);
      if (!target) return prev;

      const nextCompleted = !target.isCompleted;
      let nextCoins = prev.coins;
      let nextTotalEarned = prev.totalEarnedCoins;
      let nextCompletedCount = prev.completedCount;
      let nextMochiStreak = prev.mochiStreak;
      let nextDailyCount = prev.dailyClaimedDate === todayStr ? prev.dailyClaimedCount : 0;
      let nextPuddingDate = prev.puddingLastBonusDate;

      if (nextCompleted && !target.rewardClaimed) {
        const base = target.category === "weeding" ? 10 : 50;
        earned += base;
        nextCompletedCount += 1;
        nextDailyCount += 1;

        if (prev.selectedPartner === "mochi" && target.category === "weeding") {
          nextMochiStreak += 1;
          if (nextMochiStreak >= 3) {
            earned += 3;
            nextMochiStreak = 0;
            bonusText = "모찌 패시브: 꾸준함의 달인 (+3 코인)";
          }
        } else if (prev.selectedPartner === "master" && target.category === "subjugation") {
          earned += 10;
          bonusText = "마스터 패시브: 집중 공략 (+10 코인)";
        } else if (
          prev.selectedPartner === "pudding" &&
          nextDailyCount >= 3 &&
          prev.puddingLastBonusDate !== todayStr
        ) {
          const randBonus = Math.floor(Math.random() * 21) + 10;
          earned += randBonus;
          nextPuddingDate = todayStr;
          bonusText = `푸딩 패시브: 텐션 폭발 (+${randBonus} 코인)`;
        }

        nextCoins += earned;
        nextTotalEarned += earned;
      }

      const updatedTodos = prev.todos.map((t) =>
        t.id === id
          ? {
              ...t,
              isCompleted: nextCompleted,
              rewardClaimed: t.rewardClaimed || nextCompleted,
              completedAt: nextCompleted ? new Date().toISOString() : null,
            }
          : t
      );

      return {
        ...prev,
        coins: nextCoins,
        totalEarnedCoins: nextTotalEarned,
        completedCount: nextCompletedCount,
        mochiStreak: nextMochiStreak,
        dailyClaimedCount: nextDailyCount,
        dailyClaimedDate: todayStr,
        puddingLastBonusDate: nextPuddingDate,
        todos: updatedTodos,
      };
    });

    if (earned > 0) {
      triggerHappy(
        bonusText ? `${earned} 코인 획득! (${bonusText})` : `${earned} 코인을 획득했어!`
      );
    }

    return { earned, bonusText };
  };

  const deleteTodo = (id: string) => {
    setState((prev) => ({
      ...prev,
      todos: prev.todos.filter((t) => t.id !== id),
    }));
  };

  const selectPartner = (id: PartnerId) => {
    setState((prev) => ({ ...prev, selectedPartner: id }));
  };

  const addCustomReward = (title: string, cost: number) => {
    const trimmed = title.trim();
    if (!trimmed || cost < 10) return;
    const item: RewardItem = {
      id: `custom-${Date.now()}`,
      title: trimmed,
      cost,
      rewardType: "custom",
      emoji: "🎁",
    };
    setState((prev) => ({ ...prev, customRewards: [item, ...prev.customRewards] }));
  };

  const deleteCustomReward = (id: string) => {
    setState((prev) => ({
      ...prev,
      customRewards: prev.customRewards.filter((r) => r.id !== id),
    }));
  };

  const purchaseReward = (item: RewardItem): boolean => {
    if (state.coins < item.cost) return false;
    setState((prev) => {
      if (prev.coins < item.cost) return prev;
      const log: RewardLog = {
        id: `log-${Date.now()}`,
        rewardId: item.id,
        titleSnapshot: item.title,
        costSpent: item.cost,
        purchasedAt: new Date().toISOString(),
      };
      const nextIntimacy = { ...prev.intimacy };
      if (item.rewardType === "snack" && item.intimacyGain) {
        nextIntimacy[prev.selectedPartner] =
          (nextIntimacy[prev.selectedPartner] || 0) + item.intimacyGain;
      }
      return {
        ...prev,
        coins: prev.coins - item.cost,
        intimacy: nextIntimacy,
        rewardLogs: [log, ...prev.rewardLogs].slice(0, 20),
      };
    });
    triggerHappy(
      item.rewardType === "snack"
        ? `${item.title} 고마워! 친밀도가 올랐어!`
        : `${item.title} 보상을 사용했어!`
    );
    return true;
  };

  return (
    <TodoContext.Provider
      value={{
        ...state,
        hydrated: true,
        mood,
        partnerMessage,
        currentRank,
        nextRank,
        addTodo,
        toggleTodo,
        deleteTodo,
        selectPartner,
        addCustomReward,
        deleteCustomReward,
        purchaseReward,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodo must be used inside TodoProvider");
  return ctx;
}

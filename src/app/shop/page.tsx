"use client";

import { useState } from "react";
import { Coins, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { DEFAULT_SNACKS, PARTNERS, useTodo } from "@/context/TodoContext";
import { RewardItem } from "@/types/game";

export default function ShopPage() {
  const {
    coins,
    selectedPartner,
    customRewards,
    rewardLogs,
    addCustomReward,
    deleteCustomReward,
    purchaseReward,
  } = useTodo();

  const [title, setTitle] = useState("");
  const [cost, setCost] = useState("100");
  const [feedback, setFeedback] = useState<string | null>(null);

  const partner = PARTNERS[selectedPartner];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const numCost = Number(cost);
    if (!title.trim() || Number.isNaN(numCost) || numCost < 10) return;
    addCustomReward(title, numCost);
    setTitle("");
    setCost("100");
  };

  const handleBuy = (item: RewardItem) => {
    const ok = purchaseReward(item);
    if (ok) {
      setFeedback(`"${item.title}" 구매 완료! (-${item.cost}C)`);
    } else {
      setFeedback("코인이 부족합니다. 퀘스트를 완료해 코인을 모아보세요!");
    }
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-bold tracking-wider text-outline">
            REWARD &amp; SNACK SHOP
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
            보수 상점
          </h2>
        </div>

        <div className="px-4 py-2 rounded-xl border-2 border-ink bg-secondary-container flex items-center gap-2 shadow-[2px_2px_0px_#3B2B23]">
          <Coins className="w-4 h-4 text-ink" />
          <span className="font-mono text-base font-bold text-ink">
            {coins.toLocaleString()} C
          </span>
        </div>
      </div>

      {feedback && (
        <div className="ink-card-sm rounded-xl px-4 py-3 bg-weeding-container text-on-weeding-container text-sm font-bold">
          {feedback}
        </div>
      )}

      {/* Custom Rewards */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-ink">
          나만의 현실 보상
        </h3>

        <form
          onSubmit={handleAdd}
          className="ink-card-sm rounded-2xl p-4 bg-white flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="보상 이름 (예: 치킨 시켜 먹기)"
            className="flex-1 rounded-xl border-2 border-ink bg-surface px-3 py-2 text-sm font-medium text-ink"
          />
          <input
            type="number"
            min={10}
            step={10}
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className="w-full sm:w-28 rounded-xl border-2 border-ink bg-surface px-3 py-2 font-mono text-sm font-bold text-ink"
          />
          <button
            type="submit"
            className="ink-btn rounded-xl bg-primary text-on-primary px-4 py-2 text-sm font-bold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>등록</span>
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {customRewards.map((item) => (
            <div
              key={item.id}
              className="ink-card-sm rounded-2xl p-4 bg-white flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{item.emoji || "🎁"}</span>
                  <span className="font-bold text-sm text-ink truncate">
                    {item.title}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-secondary mt-1 block">
                  {item.cost.toLocaleString()} C
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleBuy(item)}
                  className="ink-btn rounded-xl bg-secondary-container text-ink px-3 py-1.5 text-xs font-bold cursor-pointer"
                >
                  사용하기
                </button>
                <button
                  type="button"
                  onClick={() => deleteCustomReward(item.id)}
                  aria-label="보상 삭제"
                  className="p-1.5 text-outline hover:text-error cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Snacks */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-ink">
            파트너 간식 선물
          </h3>
          <span className="text-xs font-semibold text-on-surface-variant">
            대상: {partner.name}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DEFAULT_SNACKS.map((snack) => (
            <div
              key={snack.id}
              className="ink-card-sm rounded-2xl p-4 bg-white flex flex-col justify-between gap-3"
            >
              <div>
                <span className="text-3xl block">{snack.emoji}</span>
                <h4 className="font-bold text-sm text-ink mt-2">{snack.title}</h4>
                <p className="text-xs text-primary font-semibold mt-0.5">
                  친밀도 +{snack.intimacyGain}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleBuy(snack)}
                className="ink-btn w-full rounded-xl bg-primary text-on-primary py-2 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{snack.cost} C 선물</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Logs */}
      <section className="space-y-2">
        <h3 className="font-display text-base font-bold text-ink">
          최근 사용 내역
        </h3>
        <div className="ink-card-sm rounded-2xl p-4 bg-white">
          {rewardLogs.length === 0 ? (
            <p className="text-xs text-on-surface-variant">
              아직 사용한 보상이 없습니다.
            </p>
          ) : (
            <ul className="divide-y divide-outline-variant">
              {rewardLogs.map((log) => (
                <li
                  key={log.id}
                  className="py-2 flex items-center justify-between text-xs"
                >
                  <span className="font-semibold text-ink">
                    {log.titleSnapshot}
                  </span>
                  <span className="font-mono font-bold text-primary">
                    -{log.costSpent} C
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

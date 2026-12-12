"use client";

import { Award, CheckCircle2, Heart, Sparkles } from "lucide-react";
import { PARTNERS, RANK_TIERS, useTodo } from "@/context/TodoContext";
import { PartnerId } from "@/types/game";

export default function CharacterPage() {
  const {
    selectedPartner,
    selectPartner,
    intimacy,
    completedCount,
    totalEarnedCoins,
    currentRank,
    nextRank,
  } = useTodo();

  const partnerList = Object.values(PARTNERS);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs font-bold tracking-wider text-outline">
          PARTNER &amp; RANK STATUS
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
          파트너 상태 &amp; 승급
        </h2>
      </div>

      {/* Rank Card */}
      <section className="ink-card rounded-2xl p-5 bg-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl border-2 border-ink bg-secondary-container flex items-center justify-center">
              <Award className="w-6 h-6 text-ink" />
            </div>
            <div>
              <span className="font-mono text-xs font-bold text-outline">
                {currentRank.code}
              </span>
              <h3 className="font-display text-xl font-bold text-ink">
                {currentRank.tier}
              </h3>
            </div>
          </div>

          <div className="flex gap-4 text-right">
            <div>
              <span className="text-xs text-on-surface-variant block">누적 완료</span>
              <span className="font-mono text-lg font-bold text-ink">
                {completedCount}회
              </span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">누적 코인</span>
              <span className="font-mono text-lg font-bold text-ink">
                {totalEarnedCoins.toLocaleString()}C
              </span>
            </div>
          </div>
        </div>

        {nextRank ? (
          <div className="rounded-xl border-2 border-ink bg-surface-container-low p-3.5 text-xs space-y-1.5">
            <div className="flex justify-between font-bold text-ink">
              <span>다음 승급: {nextRank.tier}</span>
              <span className="font-mono">
                완료 {completedCount}/{nextRank.minCompleted} · 코인{" "}
                {totalEarnedCoins}/{nextRank.minCoins}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full border border-ink bg-white overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round(
                      ((completedCount / nextRank.minCompleted +
                        totalEarnedCoins / nextRank.minCoins) /
                        2) *
                        100
                    )
                  )}%`,
                }}
              />
            </div>
          </div>
        ) : (
          <p className="text-xs font-bold text-weeding">
            최고 등급인 최상위 랭커에 도달했습니다!
          </p>
        )}

        {/* Rank Roadmap */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
          {RANK_TIERS.map((r) => {
            const unlocked =
              completedCount >= r.minCompleted && totalEarnedCoins >= r.minCoins;
            return (
              <div
                key={r.code}
                className={`rounded-xl border-2 px-3 py-2 text-xs ${
                  unlocked
                    ? "border-ink bg-weeding-container/60 text-ink font-bold"
                    : "border-outline-variant bg-surface text-outline"
                }`}
              >
                <div className="font-mono text-[10px]">{r.code}</div>
                <div>{r.tier}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Partner Selection */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="font-display text-lg font-bold text-ink">
            오리지널 파트너 선택
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {partnerList.map((p) => {
            const isSelected = selectedPartner === p.id;
            const emoji =
              p.id === "mochi" ? "🐹" : p.id === "pudding" ? "🐰" : "🦦";
            const score = intimacy[p.id as PartnerId] || 0;

            return (
              <div
                key={p.id}
                className={`ink-card rounded-2xl p-4 flex flex-col justify-between transition-all ${
                  isSelected ? "ring-2 ring-primary bg-white" : "bg-white/90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-xl border-2 border-ink flex items-center justify-center text-2xl"
                      style={{ backgroundColor: p.bgColor }}
                    >
                      {emoji}
                    </div>
                    <span className="flex items-center gap-1 font-mono text-xs font-bold text-primary">
                      <Heart className="w-3.5 h-3.5 fill-primary" />
                      {score}
                    </span>
                  </div>

                  <h4 className="font-display text-lg font-bold text-ink mt-3">
                    {p.name}
                  </h4>
                  <p className="text-xs text-on-surface-variant">{p.title}</p>

                  <div className="mt-3 rounded-xl border border-ink/30 bg-surface-container-low p-2.5">
                    <p className="text-[11px] font-bold text-ink">{p.skillName}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5 leading-snug">
                      {p.skillDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => selectPartner(p.id)}
                  className={`mt-4 w-full py-2 rounded-xl border-2 border-ink text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? "bg-weeding text-white"
                      : "ink-btn bg-secondary-container text-ink"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>함께하는 중</span>
                    </>
                  ) : (
                    <span>파트너로 선택</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

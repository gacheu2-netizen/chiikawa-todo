"use client";

import { useState } from "react";
import { Check, Plus, Sprout, Swords, Trash2, Calendar } from "lucide-react";
import { PartnerStage } from "@/components/partner/PartnerStage";
import { useTodo } from "@/context/TodoContext";
import { QuestCategory } from "@/types/game";

export default function DashboardPage() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<QuestCategory>("weeding");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState<"all" | QuestCategory>("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTodo(title, category, dueDate || null);
    setTitle("");
    setDueDate("");
  };

  const filteredTodos = todos.filter((t) =>
    filter === "all" ? true : t.category === filter
  );

  const pendingCount = todos.filter((t) => !t.isCompleted).length;
  const doneCount = todos.filter((t) => t.isCompleted).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-bold tracking-wider text-outline">
            DAILY QUEST LEDGER
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
            오늘의 노동 일지
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1 rounded-full border-2 border-ink bg-white">
            남은 퀘스트 {pendingCount}
          </span>
          <span className="px-3 py-1 rounded-full border-2 border-ink bg-weeding-container text-on-weeding-container">
            완료 {doneCount}
          </span>
        </div>
      </div>

      <PartnerStage />

      {/* Quest Input Form */}
      <form onSubmit={handleSubmit} className="ink-card rounded-2xl p-4 md:p-5 bg-white space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="오늘 완수할 제초 또는 토벌 퀘스트를 입력하세요..."
            className="flex-1 rounded-xl border-2 border-ink bg-surface px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="submit"
            className="ink-btn rounded-xl bg-primary text-on-primary px-5 py-2.5 text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>퀘스트 등록</span>
          </button>
        </div>

        <div className="flex flex-nowrap items-center gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setCategory("weeding")}
            className={`px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              category === "weeding"
                ? "bg-weeding-container text-on-weeding-container border-ink"
                : "bg-white text-on-surface-variant border-outline-variant"
            }`}
          >
            <Sprout className="w-3.5 h-3.5 shrink-0" />
            <span>제초 (+10C)</span>
          </button>

          <button
            type="button"
            onClick={() => setCategory("subjugation")}
            className={`px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              category === "subjugation"
                ? "bg-subjugation-container text-on-subjugation-container border-ink"
                : "bg-white text-on-surface-variant border-outline-variant"
            }`}
          >
            <Swords className="w-3.5 h-3.5 shrink-0" />
            <span>토벌 (+50C)</span>
          </button>

          <label className="ml-auto flex items-center gap-1 min-w-0 text-xs font-semibold text-on-surface-variant">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-[116px] min-w-0 rounded-lg border border-ink bg-surface px-1.5 py-1 text-xs text-ink"
            />
          </label>
        </div>
      </form>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(
          [
            { key: "all", label: "전체" },
            { key: "weeding", label: "🌱 제초" },
            { key: "subjugation", label: "⚔️ 토벌" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-full border-2 text-xs font-bold cursor-pointer transition-all ${
              filter === tab.key
                ? "bg-ink text-white border-ink"
                : "bg-white text-ink border-ink/30 hover:border-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quest List */}
      <div className="space-y-3">
        {filteredTodos.length === 0 ? (
          <div className="ink-card-sm rounded-2xl p-8 text-center bg-white">
            <p className="text-sm font-semibold text-on-surface-variant">
              등록된 퀘스트가 없습니다. 위에서 새로운 할 일을 추가해 보세요!
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => {
            const isWeeding = todo.category === "weeding";
            return (
              <div
                key={todo.id}
                className={`ink-card-sm rounded-2xl p-4 flex items-center gap-3.5 transition-opacity ${
                  todo.isCompleted ? "bg-surface-container-low opacity-75" : "bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTodo(todo.id)}
                  aria-label="퀘스트 완료 토글"
                  className={`w-7 h-7 rounded-lg border-2 border-ink flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                    todo.isCompleted
                      ? "bg-weeding text-white"
                      : "bg-white hover:bg-surface-variant"
                  }`}
                >
                  {todo.isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full border border-ink ${
                        isWeeding
                          ? "bg-weeding-container text-on-weeding-container"
                          : "bg-subjugation-container text-on-subjugation-container"
                      }`}
                    >
                      {isWeeding ? "🌱 제초 · 10C" : "⚔️ 토벌 · 50C"}
                    </span>
                    {todo.dueDate && (
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        마감 {todo.dueDate}
                      </span>
                    )}
                    {todo.rewardClaimed && (
                      <span className="font-mono text-[10px] font-bold text-weeding">
                        보수 지급됨
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm md:text-base font-semibold break-words ${
                      todo.isCompleted ? "line-through text-outline" : "text-ink"
                    }`}
                  >
                    {todo.title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="퀘스트 삭제"
                  className="p-2 rounded-lg text-outline hover:text-error hover:bg-error-container/40 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

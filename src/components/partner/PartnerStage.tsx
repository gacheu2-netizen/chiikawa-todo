"use client";

import { useTodo, PARTNERS } from "@/context/TodoContext";
import { PartnerId, PartnerMood } from "@/types/game";

function PartnerAvatar({ id, mood }: { id: PartnerId; mood: PartnerMood }) {
  const face =
    mood === "happy"
      ? "(*^▽^*)"
      : mood === "sad"
      ? "(；ω；)"
      : id === "mochi"
      ? "(・ω・)"
      : id === "pudding"
      ? "(≧▽≦)"
      : "(｀・ω・´)";

  const badge = id === "mochi" ? "🐹" : id === "pudding" ? "🐰" : "🦦";

  return (
    <div
      className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 border-ink flex flex-col items-center justify-center shrink-0 shadow-[2px_2px_0px_#3B2B23]"
      style={{ backgroundColor: PARTNERS[id].bgColor }}
    >
      <span className="text-3xl leading-none">{badge}</span>
      <span className="font-mono text-xs font-bold text-ink mt-1.5">{face}</span>
    </div>
  );
}

export function PartnerStage() {
  const { selectedPartner, mood, partnerMessage, intimacy } = useTodo();
  const partner = PARTNERS[selectedPartner];
  const score = intimacy[selectedPartner] || 0;

  return (
    <section className="ink-card rounded-2xl p-4 md:p-5 bg-white">
      <div className="flex items-center gap-4">
        <PartnerAvatar id={selectedPartner} mood={mood} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-lg font-bold text-ink">{partner.name}</span>
            <span className="text-xs px-2 py-0.5 rounded-full border border-ink bg-surface-variant font-semibold text-on-surface-variant">
              {partner.title}
            </span>
            <span className="font-mono text-xs text-primary font-bold ml-auto">
              친밀도 {score}
            </span>
          </div>

          <div className="mt-2.5 relative rounded-xl border-2 border-ink bg-surface-variant px-3.5 py-2.5">
            <p className="text-sm font-medium text-ink leading-relaxed">{partnerMessage}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { AlertCircle, BookOpen, ExternalLink } from 'lucide-react';
import { getKeywordEntry, getMechanicGuideLink } from '../data/keywordGlossary';
import { ManaText } from './ManaPips';
import type { DeckPilotingGuide, NormalizedDeck } from '../schema/deckSchema';

interface MechanicsTabProps {
  deck: NormalizedDeck;
  guide: DeckPilotingGuide;
  onOpenCard: (cardName: string) => void;
}

export const MechanicsTab: React.FC<MechanicsTabProps> = ({ deck, guide, onOpenCard }) => {
  const [expandedKeywords, setExpandedKeywords] = useState<Record<string, boolean>>({});

  const keywordGroups = useMemo(() => {
    const map = new Map<string, string[]>();
    const allCards = deck.commander ? [deck.commander, ...deck.cards] : deck.cards;
    for (const card of allCards) {
      for (const kw of card.keywords) {
        if (!map.has(kw)) map.set(kw, []);
        const list = map.get(kw)!;
        if (!list.includes(card.name)) list.push(card.name);
      }
    }
    return Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  }, [deck]);

  const toggleExpanded = (kw: string) => {
    setExpandedKeywords((prev) => ({ ...prev, [kw]: !prev[kw] }));
  };

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <BookOpen className="h-4 w-4" />
          Core Mechanics & Rules Reminders
        </div>
        <div className="space-y-3">
          {guide.mechanics.map((mech) => {
            const ruleLink = getMechanicGuideLink(mech.name);
            return (
              <article key={mech.name} className="rounded-lg border border-slate-800 bg-obsidian/60 p-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-display text-base font-semibold text-slate-100">{mech.name}</h4>
                  {ruleLink && (
                    <a
                      href={ruleLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read ${ruleLink.label} rules on MTG Wiki`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-sky-500/35 bg-sky-500/10 px-2 py-0.5 text-[11px] font-medium text-sky-300 hover:border-sky-400/60 hover:text-sky-200"
                    >
                      Rules
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  <ManaText text={mech.reminder} />
                </p>
                {mech.gotcha && (
                  <p className="mt-2 flex items-start gap-1.5 rounded-md border border-amber-500/30 bg-amber-950/25 px-2.5 py-1.5 text-xs text-amber-200">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>
                      <strong className="text-amber-300">Gotcha:</strong> <ManaText text={mech.gotcha} />
                    </span>
                  </p>
                )}
                {mech.keyCards.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {mech.keyCards.map((cardName) => (
                      <button
                        key={cardName}
                        type="button"
                        onClick={() => onOpenCard(cardName)}
                        className="rounded-md border border-slate-700 bg-panel px-2 py-0.5 text-[11px] text-slate-200 hover:border-gold-500/50 hover:text-gold-400"
                      >
                        {cardName}
                      </button>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-sm font-semibold text-gold-400">
            All Deck Keywords ({keywordGroups.length})
          </h4>
          <span className="text-[11px] text-slate-400">
            Quick offline definitions + MTG Wiki rules links
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {keywordGroups.map(([kw, cards]) => {
            const entry = getKeywordEntry(kw);
            const isExpanded = Boolean(expandedKeywords[kw]);
            const visibleCards = isExpanded ? cards : cards.slice(0, 6);
            return (
              <div key={kw} className="offscreen-defer rounded-lg border border-slate-800 bg-obsidian/50 p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate text-xs font-semibold text-slate-100">{kw}</span>
                    <span className="shrink-0 rounded bg-panel px-1.5 py-0.5 font-mono text-[10px] text-gold-400 tabular-nums">
                      {cards.length}
                    </span>
                  </div>
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${kw} rules on MTG Wiki`}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-medium text-sky-300 hover:border-sky-400/60 hover:text-sky-200"
                  >
                    Rules
                    <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                  <ManaText text={entry.summary} />
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1">
                  {visibleCards.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => onOpenCard(name)}
                      className="rounded border border-slate-700/80 px-1.5 py-0.5 text-[10px] text-slate-300 hover:border-gold-500/40 hover:text-gold-400"
                    >
                      {name}
                    </button>
                  ))}
                  {cards.length > 6 && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(kw)}
                      className="rounded px-1.5 py-0.5 text-[10px] font-medium text-gold-400 hover:underline"
                    >
                      {isExpanded ? 'Show less' : `+${cards.length - 6} more`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

import React, { useMemo } from 'react';
import { Compass, Search } from 'lucide-react';
import { ManaText } from './ManaPips';
import type { DeckPilotingGuide, NormalizedDeck } from '../schema/deckSchema';

interface TutorTabProps {
  deck: NormalizedDeck;
  guide: DeckPilotingGuide;
  onOpenCard: (cardName: string) => void;
}

export const TutorTab: React.FC<TutorTabProps> = ({ deck, guide, onOpenCard }) => {
  const detectedTutors = useMemo(() => {
    return deck.cards.filter((c) => c.roles.includes('tutor'));
  }, [deck]);

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <Compass className="h-4 w-4" />
          Tutor & Search Cheat Sheet
        </div>

        {guide.tutors.length === 0 ? (
          <p className="rounded-lg border border-slate-800 bg-obsidian/60 p-3 text-xs text-slate-300">
            This deck has no non-land tutors. Lean on card draw, filtering, and redundant payoffs instead.
          </p>
        ) : (
          <div className="space-y-3">
            {guide.tutors.map((tutor) => (
              <div key={tutor.tutorCard} className="rounded-lg border border-slate-800 bg-obsidian/60 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenCard(tutor.tutorCard)}
                    className="font-display text-base font-semibold text-gold-400 underline decoration-gold-500/40 hover:text-gold-300"
                  >
                    {tutor.tutorCard}
                  </button>
                  <span className="rounded-md border border-slate-700 bg-panel px-2 py-0.5 text-[11px] text-slate-300">
                    <ManaText text={tutor.canFind} />
                  </span>
                </div>

                <div className="mt-2.5 space-y-1.5">
                  {tutor.topTargets.map((target, idx) => (
                    <div
                      key={`${target.cardName}-${idx}`}
                      className="flex flex-col gap-0.5 rounded-md border border-slate-800/80 bg-slatecard/80 px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenCard(target.cardName)}
                        className="text-left text-xs font-semibold text-slate-100 underline decoration-slate-600 hover:text-gold-400"
                      >
                        {target.cardName}
                      </button>
                      <span className="text-xs text-slate-400 sm:text-right">
                        <ManaText text={target.situation} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {detectedTutors.length > 0 && (
        <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
          <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
            <Search className="h-3.5 w-3.5 text-gold-400" />
            All library-search cards tagged in deck ({detectedTutors.length})
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {detectedTutors.map((card) => (
              <button
                key={card.cardKey}
                type="button"
                onClick={() => onOpenCard(card.name)}
                className="rounded-md border border-slate-700 bg-obsidian/70 px-2.5 py-1 text-xs text-slate-200 hover:border-gold-500/50 hover:text-gold-400"
              >
                {card.qty > 1 ? `${card.qty}× ` : ''}
                {card.name}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

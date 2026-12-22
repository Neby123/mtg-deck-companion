import React, { useState } from 'react';
import { Check, Dices, RotateCcw, TriangleAlert } from 'lucide-react';
import { isLandCard, sampleOpeningHand, type OpeningHandSample } from '../lib/deckInsights';
import type { DeckPilotingGuide, NormalizedDeck } from '../schema/deckSchema';
import { ManaCostPips, ManaText } from './ManaPips';

interface HandSimulatorTabProps {
  deck: NormalizedDeck;
  guide: DeckPilotingGuide;
  onOpenCard: (cardName: string) => void;
}

export const HandSimulatorTab: React.FC<HandSimulatorTabProps> = ({ deck, guide, onOpenCard }) => {
  const [sample, setSample] = useState<OpeningHandSample>(() => sampleOpeningHand(deck.cards, 0));
  const [showNextDraws, setShowNextDraws] = useState(false);

  const handleNewHand = () => {
    setSample(sampleOpeningHand(deck.cards, 0));
    setShowNextDraws(false);
  };

  const handleMulligan = () => {
    setSample((prev) => sampleOpeningHand(deck.cards, Math.min(prev.mulliganCount + 1, 6)));
    setShowNextDraws(false);
  };

  const verdict =
    sample.landCount >= 2 && sample.landCount <= 4 && (sample.hasEarlyPlay || sample.hasRampOrDraw)
      ? { label: 'Likely Keep', cls: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300' }
      : sample.landCount <= 1 || sample.landCount >= 6
        ? { label: 'Strong Mulligan Candidate', cls: 'border-rose-500/40 bg-rose-500/15 text-rose-300' }
        : { label: 'Borderline: Check Colors & Plan', cls: 'border-amber-500/40 bg-amber-500/15 text-amber-300' };

  return (
    <div className="space-y-4">
      {/* Live Hand Simulator */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-gold-400">Opening Hand Simulator</h3>
            <p className="text-xs text-slate-400">
              London mulligan, hand #{sample.mulliganCount + 1}
              {sample.bottomCount > 0 ? ` (put ${sample.bottomCount} on bottom)` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleMulligan}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-panel px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-amber-500/50 hover:text-amber-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Mulligan
            </button>
            <button
              type="button"
              onClick={handleNewHand}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/50 bg-gold-500/15 px-3 py-1.5 text-xs font-semibold text-gold-400 hover:bg-gold-500/25"
            >
              <Dices className="h-3.5 w-3.5" />
              New 7
            </button>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded-md border px-2 py-1 font-semibold ${verdict.cls}`}>
            {verdict.label}
          </span>
          <span className="rounded-md border border-slate-700 bg-obsidian/70 px-2 py-1 text-slate-300">
            Lands: <strong className="font-mono text-white">{sample.landCount}</strong>
          </span>
          <span className="rounded-md border border-slate-700 bg-obsidian/70 px-2 py-1 text-slate-300">
            Avg Non-Land CMC: <strong className="font-mono text-white">{sample.avgNonLandCmc}</strong>
          </span>
          <span className="rounded-md border border-slate-700 bg-obsidian/70 px-2 py-1 text-slate-300">
            Early Play: <strong>{sample.hasEarlyPlay ? 'Yes' : 'No'}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {sample.hand.map((card, idx) => (
            <button
              key={`${card.cardKey}-${idx}`}
              type="button"
              onClick={() => onOpenCard(card.name)}
              className={`flex items-center justify-between gap-2 rounded-lg border p-2.5 text-left transition hover:border-gold-500/50 ${
                isLandCard(card)
                  ? 'border-emerald-900/60 bg-emerald-950/20'
                  : 'border-slate-800 bg-obsidian/60'
              }`}
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-slate-100">{card.name}</div>
                <div className="truncate text-[11px] text-slate-400">{card.typeLine}</div>
              </div>
              <ManaCostPips manaCost={card.manaCost} size="sm" />
            </button>
          ))}
        </div>

        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowNextDraws((v) => !v)}
            className="text-xs text-sky-400 underline hover:text-sky-300"
          >
            {showNextDraws ? 'Hide next 5 draws' : 'Peek next 5 draws'}
          </button>
          {showNextDraws && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sample.nextDraws.map((card, idx) => (
                <button
                  key={`${card.cardKey}-d-${idx}`}
                  type="button"
                  onClick={() => onOpenCard(card.name)}
                  className="rounded-md border border-slate-700 bg-panel px-2 py-1 text-xs text-slate-200 hover:border-gold-500/40"
                >
                  <span className="mr-1 font-mono text-slate-500">+{idx + 1}</span>
                  {card.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mulligan Guide */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-gold-400">Starting Hand & Mulligan Guide</h4>
          <span className="rounded-md border border-gold-500/30 bg-gold-500/10 px-2 py-0.5 text-xs text-gold-400">
            Ideal lands: <ManaText text={guide.mulligan.idealLands} />
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/15 p-3">
            <h5 className="mb-1.5 text-xs font-semibold text-emerald-300">
              Keep checklist
            </h5>
            <ul className="space-y-1.5 text-xs text-slate-200">
              {guide.mulligan.keepCriteria.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>
                    <ManaText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-rose-500/25 bg-rose-950/15 p-3">
            <h5 className="mb-1.5 text-xs font-semibold text-rose-300">
              Mulligan warnings
            </h5>
            <ul className="space-y-1.5 text-xs text-slate-200">
              {guide.mulligan.mulliganWarnings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                  <span>
                    <ManaText text={item} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-3">
          <h5 className="mb-1.5 text-xs font-semibold text-slate-300">Snap-Keep Cards</h5>
          <div className="flex flex-wrap gap-1.5">
            {guide.mulligan.autoKeepCards.map((cardName) => (
              <button
                key={cardName}
                type="button"
                onClick={() => onOpenCard(cardName)}
                className="rounded-md border border-gold-500/40 bg-gold-500/10 px-2.5 py-1 text-xs font-medium text-gold-400 hover:bg-gold-500/20"
              >
                {cardName}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 rounded-lg border border-slate-800 bg-obsidian/60 p-3 text-xs leading-relaxed text-slate-300">
          <strong className="text-slate-100">Ideal turns 1 to 3:</strong>{' '}
          <ManaText text={guide.mulligan.firstThreeTurns} />
        </p>
      </section>
    </div>
  );
};

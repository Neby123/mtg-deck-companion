import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, Check, Dices, Plus, RotateCcw, Star, TriangleAlert } from 'lucide-react';
import {
  isLandCard,
  normalizeLookupKey,
  sampleOpeningHand,
  type OpeningHandSample,
} from '../lib/deckInsights';
import type { DeckPilotingGuide, NormalizedDeck, ScryfallCard } from '../schema/deckSchema';
import { ManaCostPips, ManaPip, ManaText } from './ManaPips';

interface HandSimulatorTabProps {
  deck: NormalizedDeck;
  guide: DeckPilotingGuide;
  scryfallMap: Record<string, ScryfallCard>;
  onOpenCard: (cardName: string) => void;
}

export const HandSimulatorTab: React.FC<HandSimulatorTabProps> = ({
  deck,
  guide,
  scryfallMap,
  onOpenCard,
}) => {
  const [sample, setSample] = useState<OpeningHandSample>(() =>
    sampleOpeningHand(deck.cards, 0, Math.random, {
      colorIdentity: deck.colorIdentity,
      scryfallMap,
    }),
  );
  const [bottomedIndices, setBottomedIndices] = useState<number[]>([]);
  const [drawnCount, setDrawnCount] = useState(0);

  // Reset hand cleanly when switching decks or toggling Preview Upgrades
  useEffect(() => {
    setSample(
      sampleOpeningHand(deck.cards, 0, Math.random, {
        colorIdentity: deck.colorIdentity,
        scryfallMap,
      }),
    );
    setBottomedIndices([]);
    setDrawnCount(0);
  }, [deck.id, deck.cards, deck.colorIdentity, scryfallMap]);

  const autoKeepSet = useMemo(
    () => new Set(guide.mulligan.autoKeepCards.map((n) => normalizeLookupKey(n))),
    [guide.mulligan.autoKeepCards],
  );

  const handleNewHand = () => {
    setSample(
      sampleOpeningHand(deck.cards, 0, Math.random, {
        colorIdentity: deck.colorIdentity,
        scryfallMap,
      }),
    );
    setBottomedIndices([]);
    setDrawnCount(0);
  };

  const handleMulligan = () => {
    setSample((prev) =>
      sampleOpeningHand(deck.cards, Math.min(prev.mulliganCount + 1, 6), Math.random, {
        colorIdentity: deck.colorIdentity,
        scryfallMap,
      }),
    );
    setBottomedIndices([]);
    setDrawnCount(0);
  };

  const toggleBottom = (idx: number) => {
    setBottomedIndices((prev) => {
      if (prev.includes(idx)) return prev.filter((i) => i !== idx);
      if (prev.length >= sample.bottomCount) return prev;
      return [...prev, idx];
    });
  };

  const missingColors =
    deck.colorIdentity.length >= 2 &&
    sample.landCount >= 2 &&
    sample.producedColorsInHand.length <= 1;

  const verdict =
    sample.landCount <= 1 || sample.landCount >= 6
      ? { label: 'Strong Mulligan Candidate', cls: 'border-rose-500/40 bg-rose-500/15 text-rose-300' }
      : missingColors
        ? { label: 'Borderline: Missing Colors', cls: 'border-amber-500/40 bg-amber-500/15 text-amber-300' }
        : sample.landCount >= 2 && sample.landCount <= 4 && (sample.hasEarlyPlay || sample.hasRampOrDraw)
          ? { label: 'Likely Keep', cls: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300' }
          : { label: 'Borderline: Check Colors & Plan', cls: 'border-amber-500/40 bg-amber-500/15 text-amber-300' };

  const visibleDraws = sample.nextDraws.slice(0, drawnCount);
  const canDrawMore = drawnCount < sample.nextDraws.length;

  return (
    <div className="space-y-4">
      {/* Live Hand Simulator */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-gold-400">Opening Hand Simulator</h3>
            <p className="text-xs text-slate-400">
              London mulligan, hand #{sample.mulliganCount + 1}
              {sample.bottomCount > 0
                ? ` (put ${sample.bottomCount} on bottom: ${bottomedIndices.length}/${sample.bottomCount} marked)`
                : ''}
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
            Lands: <strong className="font-mono text-white tabular-nums">{sample.landCount}</strong>
          </span>
          <span className="rounded-md border border-slate-700 bg-obsidian/70 px-2 py-1 text-slate-300">
            Avg Non-Land CMC:{' '}
            <strong className="font-mono text-white tabular-nums">{sample.avgNonLandCmc}</strong>
          </span>
          <span className="rounded-md border border-slate-700 bg-obsidian/70 px-2 py-1 text-slate-300">
            Early Play: <strong>{sample.hasEarlyPlay ? 'Yes' : 'No'}</strong>
          </span>
          {deck.colorIdentity.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-obsidian/70 px-2 py-1 text-slate-300">
              Colors:
              {sample.producedColorsInHand.length > 0 ? (
                <span className="inline-flex items-center gap-0.5">
                  {sample.producedColorsInHand.map((c) => (
                    <ManaPip key={c} symbol={c} size="xs" />
                  ))}
                </span>
              ) : (
                <strong className="text-rose-300">None</strong>
              )}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {sample.hand.map((card, idx) => {
            const isSnapKeep = autoKeepSet.has(normalizeLookupKey(card.name));
            const isBottomed = bottomedIndices.includes(idx);
            const bottomDisabled = !isBottomed && bottomedIndices.length >= sample.bottomCount;
            return (
              <div
                key={`${card.cardKey}-${idx}`}
                className={`flex items-center justify-between gap-2 rounded-lg border p-2.5 transition ${
                  isBottomed
                    ? 'border-rose-500/40 bg-rose-950/20 opacity-60'
                    : isLandCard(card)
                      ? 'border-emerald-900/60 bg-emerald-950/20'
                      : 'border-slate-800 bg-obsidian/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenCard(card.name)}
                  className="min-w-0 flex-1 text-left hover:text-gold-400"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`truncate text-sm font-medium ${
                        isBottomed ? 'line-through text-slate-400' : 'text-slate-100'
                      }`}
                    >
                      {card.name}
                    </span>
                    {isSnapKeep && (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded border border-gold-500/40 bg-gold-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-400">
                        <Star className="h-2.5 w-2.5" /> Snap-Keep
                      </span>
                    )}
                  </div>
                  <div className="truncate text-[11px] text-slate-400">{card.typeLine}</div>
                </button>
                <div className="flex shrink-0 items-center gap-1.5">
                  <ManaCostPips manaCost={card.manaCost} size="sm" />
                  {sample.bottomCount > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleBottom(idx)}
                      disabled={bottomDisabled}
                      aria-label={isBottomed ? `Keep ${card.name}` : `Put ${card.name} on bottom`}
                      className={`inline-flex items-center gap-1 rounded border px-1.5 py-1 text-[10px] font-medium transition disabled:opacity-40 ${
                        isBottomed
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-slate-700 bg-panel text-slate-300 hover:border-rose-500/50 hover:text-rose-300'
                      }`}
                    >
                      <ArrowDownToLine className="h-3 w-3" />
                      {isBottomed ? 'Keep' : 'Bottom'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawnCount((c) => Math.min(sample.nextDraws.length, c + 1))}
              disabled={!canDrawMore}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/25 disabled:opacity-45"
            >
              <Plus className="h-3.5 w-3.5" />
              {canDrawMore ? `Draw next card (Turn ${drawnCount + 1})` : 'All 5 preview draws shown'}
            </button>
            {drawnCount > 0 && (
              <button
                type="button"
                onClick={() => setDrawnCount(0)}
                className="text-xs text-slate-400 underline hover:text-slate-200"
              >
                Reset draws
              </button>
            )}
          </div>
          {visibleDraws.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {visibleDraws.map((card, idx) => (
                <button
                  key={`${card.cardKey}-d-${idx}`}
                  type="button"
                  onClick={() => onOpenCard(card.name)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-panel px-2.5 py-1 text-xs text-slate-200 hover:border-gold-500/40"
                >
                  <span className="font-semibold text-sky-400 tabular-nums">T{idx + 1}</span>
                  <span>{card.name}</span>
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
            <h5 className="mb-1.5 text-xs font-semibold text-emerald-300">Keep checklist</h5>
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
            <h5 className="mb-1.5 text-xs font-semibold text-rose-300">Mulligan warnings</h5>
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

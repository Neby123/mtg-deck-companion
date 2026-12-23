import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Crown,
  Flame,
  Package,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import { countDeckCards, getDeckCoverCard, isLandCard } from '../lib/deckInsights';
import { ManaCostPips, ManaText } from './ManaPips';
import type {
  DeckPilotingGuide,
  DeckRatings,
  NormalizedDeck,
  ScryfallCard,
  UserPilotingMeta,
} from '../schema/deckSchema';

interface DeckOverviewTabProps {
  deck: NormalizedDeck;
  guide: DeckPilotingGuide;
  meta: UserPilotingMeta;
  scryfallMap: Record<string, ScryfallCard>;
  onUpdateMeta: (next: UserPilotingMeta) => void;
  onOpenCard: (cardName: string) => void;
}

const RATING_FIELDS: { key: keyof DeckRatings; label: string; max: number }[] = [
  { key: 'overall', label: 'Overall Rating', max: 10 },
  { key: 'powerBracket', label: 'Power Bracket', max: 5 },
  { key: 'consistency', label: 'Consistency', max: 5 },
  { key: 'interaction', label: 'Interaction', max: 5 },
  { key: 'speed', label: 'Speed', max: 5 },
  { key: 'resilience', label: 'Resilience', max: 5 },
  { key: 'complexity', label: 'Piloting Complexity', max: 5 },
];

export const DeckOverviewTab: React.FC<DeckOverviewTabProps> = ({
  deck,
  guide,
  meta,
  scryfallMap,
  onUpdateMeta,
  onOpenCard,
}) => {
  const effectiveRatings: DeckRatings = {
    ...guide.ratings,
    ...(meta.ratingsOverride ?? {}),
  };

  const coverCard = getDeckCoverCard(deck, scryfallMap);
  const [artFailed, setArtFailed] = useState(false);

  useEffect(() => {
    setArtFailed(false);
  }, [deck.id]);

  const landCount = countDeckCards(deck.cards.filter(isLandCard));

  const toggleUpgradeApplied = (cardKey: string) => {
    const exists = meta.appliedUpgradeKeys.includes(cardKey);
    const nextKeys = exists
      ? meta.appliedUpgradeKeys.filter((k) => k !== cardKey)
      : [...meta.appliedUpgradeKeys, cardKey];
    onUpdateMeta({ ...meta, appliedUpgradeKeys: nextKeys });
  };

  return (
    <div className="space-y-4">
      {/* Commander / Deck Spotlight Card */}
      {coverCard && (
        <button
          type="button"
          onClick={() => onOpenCard(coverCard.name)}
          className="group relative block w-full overflow-hidden rounded-xl border border-gold-500/30 bg-slatecard text-left transition hover:border-gold-500/60"
        >
          <div className="relative h-32 w-full overflow-hidden bg-gradient-to-br from-panel via-slatecard to-obsidian sm:h-40">
            {coverCard.imageArtCrop && !artFailed && (
              <img
                src={coverCard.imageArtCrop}
                alt={coverCard.name}
                loading="eager"
                fetchPriority="high"
                onError={() => setArtFailed(true)}
                className="h-full w-full object-cover object-[50%_22%]"
              />
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3.5 sm:p-4">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-gold-400">
                  {deck.commander ? 'Commander' : 'Signature Card'}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate font-display text-lg font-semibold text-slate-100 sm:text-xl">
                    {coverCard.name}
                  </h2>
                  <ManaCostPips manaCost={coverCard.manaCost} size="sm" />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="rounded-md border border-slate-700/90 bg-obsidian/85 px-2 py-0.5 text-slate-200 tabular-nums">
                  {deck.stats.total_cards} cards
                </span>
                <span className="rounded-md border border-slate-700/90 bg-obsidian/85 px-2 py-0.5 text-slate-200 tabular-nums">
                  {landCount} lands
                </span>
                <span className="rounded-md border border-slate-700/90 bg-obsidian/85 px-2 py-0.5 text-slate-200 tabular-nums">
                  Avg {deck.stats.average_cmc.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </button>
      )}

      {/* Housekeeping / Ban Alerts */}
      {(deck.housekeepingAlerts.length > 0 || deck.validation.liveScryfallBans.length > 0) && (
        <section className="rounded-xl border border-amber-500/40 bg-amber-950/25 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            Deck Alerts & Print-List Fixes
          </div>
          <div className="space-y-2 text-xs leading-relaxed text-amber-100/90">
            {deck.validation.liveScryfallBans.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-950/40 px-3 py-2 text-rose-200">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span className="font-semibold">Live Scryfall Banned:</span>
                {deck.validation.liveScryfallBans.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => onOpenCard(name)}
                    className="rounded bg-rose-500/20 px-1.5 py-0.5 font-medium underline hover:bg-rose-500/30"
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
            {deck.housekeepingAlerts.map((alert, idx) => (
              <p key={idx}>
                <span className="font-semibold text-amber-300">{alert.alertType}:</span> {alert.message}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Summary & Win Conditions */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <Sparkles className="h-4 w-4" />
          How This Deck Plays
        </div>
        <p className="text-sm leading-relaxed text-slate-200">
          <ManaText text={guide.summary} />
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {(['early', 'mid', 'late'] as const).map((phase) => (
            <div key={phase} className="rounded-lg border border-slate-800 bg-obsidian/60 p-3">
              <div className="mb-1 text-xs font-semibold text-gold-400">
                {phase === 'early' ? 'Early (turns 1 to 3)' : phase === 'mid' ? 'Mid (turns 4 to 6)' : 'Late (turn 7+)'}
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                <ManaText text={guide.gamePlan[phase]} />
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
            <Target className="h-3.5 w-3.5 text-gold-400" />
            Win conditions
          </h4>
          <ul className="space-y-1.5">
            {guide.winConditions.map((win, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                <Flame className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  <ManaText text={win} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {guide.tablePoliticsNote && (
          <div className="mt-4 rounded-lg border border-sky-500/25 bg-sky-950/25 p-3 text-xs text-sky-200">
            <strong className="text-sky-300">Table Politics Tip:</strong>{' '}
            <ManaText text={guide.tablePoliticsNote} />
          </div>
        )}
      </section>

      {/* Best Cards / MVPs */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <Crown className="h-4 w-4" />
          Best Cards & MVPs
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {guide.bestCards.map((card) => {
            const tierCls =
              card.tier === 'MVP'
                ? 'border-gold-500/50 bg-gold-500/15 text-gold-400'
                : card.tier === 'Finisher'
                  ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                  : card.tier === 'Engine'
                    ? 'border-sky-500/40 bg-sky-500/15 text-sky-300'
                    : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300';
            return (
              <button
                key={card.cardName}
                type="button"
                onClick={() => onOpenCard(card.cardName)}
                className="flex flex-col items-start rounded-lg border border-slate-800 bg-obsidian/60 p-3 text-left transition hover:border-gold-500/45 hover:bg-panel"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-semibold text-slate-100">{card.cardName}</span>
                  <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[11px] font-medium ${tierCls}`}>
                    {card.tier}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  <ManaText text={card.why} />
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pending Print-List Buffs */}
      {deck.pendingUpgrades.length > 0 && (
        <section className="rounded-xl border border-emerald-500/30 bg-slatecard p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <Package className="h-4 w-4" />
              Pending Print-List Buffs ({deck.pendingUpgrades.length})
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={meta.previewUpgradesEnabled}
                onChange={(e) => onUpdateMeta({ ...meta, previewUpgradesEnabled: e.target.checked })}
                className="h-4 w-4 rounded accent-emerald-500"
              />
              Preview upgraded list
            </label>
          </div>
          <div className="space-y-2">
            {deck.pendingUpgrades.map((up) => {
              const applied = meta.appliedUpgradeKeys.includes(up.cardKey);
              return (
                <div
                  key={up.cardKey}
                  className={`rounded-lg border p-3 text-xs ${
                    applied
                      ? 'border-emerald-500/40 bg-emerald-950/20'
                      : 'border-slate-800 bg-obsidian/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-emerald-400">+{up.qty}</span>
                      <button
                        type="button"
                        onClick={() => onOpenCard(up.cardName)}
                        className="font-semibold text-slate-100 underline decoration-slate-600 hover:text-gold-400"
                      >
                        {up.cardName}
                      </button>
                      {up.suggestedCut && (
                        <span className="text-slate-400">
                          (replaces <span className="text-rose-300">{up.suggestedCut}</span>)
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleUpgradeApplied(up.cardKey)}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium ${
                        applied
                          ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                          : 'border-slate-700 bg-panel text-slate-300 hover:border-emerald-500/40'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {applied ? 'Swapped In' : 'Mark Swapped'}
                    </button>
                  </div>
                  <p className="mt-1 text-slate-300">
                    <ManaText text={up.reason} />
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Editable Deck Ratings */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold text-gold-400">Deck Ratings (Editable)</h4>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Scored within {deck.format}
              {deck.pendingUpgrades.length > 0
                ? ' for the current list (before pending print-list buffs).'
                : '.'}
            </p>
          </div>
          {meta.ratingsOverride && Object.keys(meta.ratingsOverride).length > 0 && (
            <button
              type="button"
              onClick={() => onUpdateMeta({ ...meta, ratingsOverride: undefined })}
              className="text-xs text-slate-400 underline hover:text-slate-200"
            >
              Reset defaults
            </button>
          )}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {RATING_FIELDS.map(({ key, label, max }) => (
            <label key={key} className="block text-xs">
              <div className="mb-1 flex justify-between text-slate-300">
                <span>{label}</span>
                <span className="font-mono font-bold text-gold-400">
                  {effectiveRatings[key]}/{max}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={max}
                step={1}
                value={effectiveRatings[key]}
                onChange={(e) =>
                  onUpdateMeta({
                    ...meta,
                    ratingsOverride: {
                      ...(meta.ratingsOverride ?? {}),
                      [key]: Number(e.target.value),
                    },
                  })
                }
                className="w-full accent-gold-500"
              />
            </label>
          ))}
        </div>
      </section>

      {/* Turn Reminders & Personal Notes */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <h4 className="mb-2 text-sm font-semibold text-gold-400">At-the-Table Reminders</h4>
        <ul className="mb-4 space-y-1.5 text-xs text-slate-200">
          {guide.turnReminders.map((rem, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
              <span>
                <ManaText text={rem} />
              </span>
            </li>
          ))}
        </ul>

        <label className="block text-xs font-semibold text-slate-300">
          Personal Piloting Notes (Saved Locally on Device)
          <textarea
            value={meta.personalNotes}
            onChange={(e) => onUpdateMeta({ ...meta, personalNotes: e.target.value })}
            placeholder="Jot down matchups, fun lines, triggers you keep forgetting, or pod notes..."
            className="field-auto mt-1.5 w-full rounded-lg border border-slate-700 bg-obsidian/70 p-2.5 text-sm font-normal text-slate-100 placeholder:text-slate-500 focus:border-gold-500 focus:outline-none"
          />
        </label>
      </section>
    </div>
  );
};

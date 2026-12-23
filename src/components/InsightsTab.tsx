import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Calculator } from 'lucide-react';
import {
  COLOR_LABELS,
  computeAverageCmc,
  computeColorBalance,
  computeManaCurve,
  computeRoleCounts,
  computeTypeBreakdown,
  countDeckCards,
  hypergeometricAtLeast,
} from '../lib/deckInsights';
import type { NormalizedDeck, ScryfallCard } from '../schema/deckSchema';

interface InsightsTabProps {
  deck: NormalizedDeck;
  scryfallMap: Record<string, ScryfallCard>;
  onSelectRole?: (role: string) => void;
}

const COLOR_BAR_CLASSES: Record<string, string> = {
  W: 'bg-[#f0e0ad]',
  U: 'bg-[#4b9ce2]',
  B: 'bg-[#9a7dc2]',
  R: 'bg-[#e0644a]',
  G: 'bg-[#5ab374]',
};

export const InsightsTab: React.FC<InsightsTabProps> = ({ deck, scryfallMap, onSelectRole }) => {
  const mainSize = countDeckCards(deck.cards);
  const curve = useMemo(() => computeManaCurve(deck.cards), [deck.cards]);
  const maxCurve = Math.max(1, ...curve.map((c) => c.count));
  const avgCmc = useMemo(() => computeAverageCmc(deck.cards), [deck.cards]);
  const colorBalance = useMemo(
    () => computeColorBalance(deck.cards, scryfallMap, deck.colorIdentity),
    [deck.cards, scryfallMap, deck.colorIdentity],
  );
  const roleCounts = useMemo(() => computeRoleCounts(deck.cards), [deck.cards]);
  const typeBreakdown = useMemo(() => computeTypeBreakdown(deck.cards), [deck.cards]);

  const landCount = roleCounts.land ?? 0;
  const rampCount = roleCounts.ramp ?? 0;
  const tutorCount = roleCounts.tutor ?? 0;
  const drawCount = roleCounts.draw ?? 0;

  const [popSize, setPopSize] = useState(mainSize);
  const [hitsInDeck, setHitsInDeck] = useState(landCount);
  const [cardsDrawn, setCardsDrawn] = useState(9);
  const [minNeeded, setMinNeeded] = useState(3);

  useEffect(() => {
    setPopSize(mainSize);
    setHitsInDeck(landCount);
  }, [deck.id, mainSize, landCount]);

  const odds = hypergeometricAtLeast(popSize, hitsInDeck, cardsDrawn, minNeeded);

  const applyPreset = (hits: number, drawn: number, min: number) => {
    setPopSize(mainSize);
    setHitsInDeck(Math.max(1, hits));
    setCardsDrawn(drawn);
    setMinNeeded(min);
  };

  return (
    <div className="space-y-4">
      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: 'Avg Non-Land CMC', value: avgCmc.toFixed(2) },
          { label: 'Lands', value: String(landCount) },
          { label: 'Ramp / Draw', value: `${rampCount} / ${drawCount}` },
          { label: 'Removal / Wipes', value: `${roleCounts.removal ?? 0} / ${roleCounts.board_wipe ?? 0}` },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-xl border border-slate-800 bg-slatecard p-3">
            <div className="text-[11px] text-slate-400">{kpi.label}</div>
            <div className="mt-0.5 font-mono text-xl font-bold text-gold-400">{kpi.value}</div>
          </div>
        ))}
      </div>

      {/* Mana Curve */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <BarChart3 className="h-4 w-4" />
          Mana Curve (Non-Land Spells)
        </div>
        <div className="grid h-40 grid-cols-8 items-end gap-2 pt-4">
          {curve.map((pt) => {
            const pct = (pt.count / maxCurve) * 100;
            return (
              <div key={pt.bucket} className="flex h-full flex-col items-center justify-end gap-1">
                <span className="font-mono text-[11px] font-semibold text-slate-200">{pt.count}</span>
                <div
                  role="img"
                  className="w-full rounded-t-md bg-gradient-to-t from-gold-600/80 to-gold-400 transition-opacity"
                  style={{ height: `${Math.max(pt.count > 0 ? 8 : 2, pct)}%` }}
                  aria-label={`CMC ${pt.bucket}: ${pt.count} cards`}
                />
                <span className="font-mono text-[11px] text-slate-400">{pt.bucket}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Color Pips vs Sources */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <h4 className="mb-3 text-sm font-semibold text-gold-400">Color Pips vs. Land Mana Sources</h4>
        <div className="space-y-3">
          {colorBalance.map((row) => (
            <div key={row.color} className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-200">
                <span className="font-semibold">{COLOR_LABELS[row.color]}</span>
                <span className="font-mono text-slate-400 tabular-nums">
                  {row.pips} pips ({Math.round(row.pipShare * 100)}%) / {row.sources} sources ({Math.round(row.sourceShare * 100)}%)
                </span>
              </div>
              <div className="grid gap-1">
                <div className="h-2 overflow-hidden rounded-full bg-obsidian">
                  <div className={`h-full rounded-full ${COLOR_BAR_CLASSES[row.color]}`} style={{ width: `${Math.round(row.pipShare * 100)}%` }} />
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-obsidian">
                  <div className={`h-full rounded-full opacity-55 ${COLOR_BAR_CLASSES[row.color]}`} style={{ width: `${Math.round(row.sourceShare * 100)}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-slate-500">Top bar: share of colored mana pips in spells. Bottom bar: share of colored land sources.</p>
      </section>

      {/* Role Counts & Card Types */}
      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-sm font-semibold text-gold-400">Role Breakdown</h4>
            {onSelectRole && (
              <span className="text-[11px] text-slate-400">Tap a role to filter Cards</span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(roleCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([role, cnt]) =>
                onSelectRole ? (
                  <button
                    key={role}
                    type="button"
                    onClick={() => onSelectRole(role)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-obsidian/70 px-2.5 py-1 text-xs text-slate-200 transition hover:border-gold-500/50 hover:text-gold-400"
                  >
                    <span className="capitalize">{role.replace('_', ' ')}</span>
                    <span className="font-mono font-bold text-gold-400 tabular-nums">{cnt}</span>
                  </button>
                ) : (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-obsidian/70 px-2.5 py-1 text-xs text-slate-200"
                  >
                    <span className="capitalize">{role.replace('_', ' ')}</span>
                    <span className="font-mono font-bold text-gold-400 tabular-nums">{cnt}</span>
                  </span>
                ),
              )}
          </div>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
          <h4 className="mb-2.5 text-sm font-semibold text-gold-400">Card Types</h4>
          <div className="space-y-1.5 text-xs">
            {typeBreakdown.map((t) => (
              <div key={t.label} className="flex items-center justify-between text-slate-200">
                <span>{t.label}</span>
                <span className="font-mono font-semibold text-gold-400">{t.count}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Hypergeometric Calculator */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-gold-400">
            <Calculator className="h-4 w-4" />
            Draw Odds Calculator (Hypergeometric)
          </div>
          <span className="font-mono text-[11px] text-slate-400">Library ({mainSize} cards)</span>
        </div>
        <div className="mb-3 flex flex-wrap gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={() => applyPreset(landCount, 9, 3)}
            className="rounded-md border border-slate-700 bg-panel px-2 py-1 text-slate-200 hover:border-gold-500/50"
          >
            3+ lands by T3
          </button>
          <button
            type="button"
            onClick={() => applyPreset(landCount, 10, 4)}
            className="rounded-md border border-slate-700 bg-panel px-2 py-1 text-slate-200 hover:border-gold-500/50"
          >
            4+ lands by T4
          </button>
          <button
            type="button"
            onClick={() => applyPreset(rampCount, 7, 1)}
            className="rounded-md border border-slate-700 bg-panel px-2 py-1 text-slate-200 hover:border-gold-500/50"
          >
            Ramp in opener (7)
          </button>
          {tutorCount > 0 && (
            <button
              type="button"
              onClick={() => applyPreset(tutorCount, 10, 1)}
              className="rounded-md border border-slate-700 bg-panel px-2 py-1 text-slate-200 hover:border-gold-500/50"
            >
              Tutor by T4
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
          {[
            { label: 'Deck Size', value: popSize, set: setPopSize, min: 1, max: 120 },
            { label: 'Hits in Deck', value: hitsInDeck, set: setHitsInDeck, min: 0, max: popSize },
            { label: 'Cards Seen', value: cardsDrawn, set: setCardsDrawn, min: 1, max: Math.min(30, popSize) },
            { label: 'At Least', value: minNeeded, set: setMinNeeded, min: 1, max: Math.min(10, cardsDrawn) },
          ].map((ctrl) => (
            <label key={ctrl.label} className="block">
              <span className="text-slate-400">{ctrl.label}</span>
              <input
                type="number"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.value}
                onChange={(e) => ctrl.set(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-obsidian px-2.5 py-1.5 font-mono text-sm text-white focus:border-gold-500 focus:outline-none"
              />
            </label>
          ))}
        </div>

        <div className="mt-3 flex items-baseline justify-between rounded-lg border border-gold-500/30 bg-gold-500/10 px-4 py-2.5">
          <span className="text-xs text-slate-200">
            Chance of drawing at least <strong>{minNeeded}</strong> in <strong>{cardsDrawn}</strong> cards:
          </span>
          <span className="font-mono text-2xl font-bold text-gold-400">{(odds * 100).toFixed(1)}%</span>
        </div>
      </section>
    </div>
  );
};

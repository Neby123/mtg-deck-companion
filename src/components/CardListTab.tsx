import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { DeckCard, NormalizedDeck } from '../schema/deckSchema';
import { ManaCostPips } from './ManaPips';

interface CardListTabProps {
  deck: NormalizedDeck;
  onOpenCard: (cardName: string, roles?: string[]) => void;
}

const ROLE_FILTERS = [
  'all',
  'ramp',
  'draw',
  'removal',
  'board_wipe',
  'tutor',
  'protection',
  'counterspell',
  'tokens',
  'graveyard',
  'politics',
  'land',
];

export const CardListTab: React.FC<CardListTabProps> = ({ deck, onOpenCard }) => {
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState<'all' | 'main' | 'sideboard'>('all');
  const [role, setRole] = useState('all');

  const combinedCards = useMemo<DeckCard[]>(() => {
    const out: DeckCard[] = [];
    if (deck.commander && zone !== 'sideboard') out.push(deck.commander);
    if (zone !== 'sideboard') out.push(...deck.cards);
    if (zone !== 'main') out.push(...deck.sideboard);
    return out;
  }, [deck, zone]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combinedCards
      .filter((c) => {
        if (role !== 'all' && !c.roles.includes(role)) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.typeLine.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)) ||
          c.roles.some((r) => r.includes(q))
        );
      })
      .sort((a, b) => {
        if (a.zone === 'commander') return -1;
        if (b.zone === 'commander') return 1;
        if (a.zone !== b.zone) return a.zone === 'main' ? -1 : 1;
        if (a.cmc !== b.cmc) return a.cmc - b.cmc;
        return a.name.localeCompare(b.name);
      });
  }, [combinedCards, query, role]);

  const totalShown = filtered.reduce((s, c) => s + c.qty, 0);

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-800 bg-slatecard p-3 space-y-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            aria-label="Search cards, types, or keywords"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cards, types, keywords..."
            className="w-full rounded-lg border border-slate-700 bg-obsidian py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500 focus:outline-none"
          />
        </div>

        {deck.sideboard.length > 0 && (
          <div className="flex gap-1.5 text-xs">
            {(['all', 'main', 'sideboard'] as const).map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZone(z)}
                className={`rounded-md border px-2.5 py-1 capitalize ${
                  zone === z
                    ? 'border-gold-500/50 bg-gold-500/15 text-gold-400 font-semibold'
                    : 'border-slate-700 bg-panel text-slate-300'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          {ROLE_FILTERS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-md border px-2 py-0.5 capitalize ${
                role === r
                  ? 'border-gold-500/50 bg-gold-500/15 text-gold-400 font-semibold'
                  : 'border-slate-800 bg-obsidian/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              {r.replace('_', ' ')}
            </button>
          ))}
        </div>
        <div className="text-[11px] text-slate-400">
          Showing <strong className="font-mono text-slate-200">{totalShown}</strong> cards ({filtered.length} entries)
        </div>
      </div>

      <div className="divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800 bg-slatecard">
        {filtered.map((card) => (
          <button
            key={`${card.zone}-${card.cardKey}`}
            type="button"
            onClick={() => onOpenCard(card.name, card.roles)}
            className="offscreen-defer flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-panel/80"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-gold-400">{card.qty}×</span>
                <span className="truncate text-sm font-medium text-slate-100">{card.name}</span>
                {card.zone === 'commander' && (
                  <span className="shrink-0 rounded border border-gold-500/40 bg-gold-500/15 px-1.5 py-0.5 text-[11px] font-medium text-gold-400">
                    Commander
                  </span>
                )}
                {card.zone === 'sideboard' && (
                  <span className="shrink-0 rounded border border-sky-500/40 bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-medium text-sky-300">
                    Sideboard
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                <span className="truncate">{card.typeLine}</span>
                {card.roles
                  .filter((r) => r !== 'land')
                  .slice(0, 3)
                  .map((r) => (
                    <span key={r} className="rounded bg-obsidian/90 px-1.5 py-0 text-[10px] text-slate-300">
                      {r.replace('_', ' ')}
                    </span>
                  ))}
              </div>
            </div>
            <ManaCostPips manaCost={card.manaCost} size="sm" />
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="p-6 text-center text-xs text-slate-400">No cards match your current filter.</div>
        )}
      </div>
    </div>
  );
};

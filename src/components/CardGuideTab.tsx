import React, { useMemo, useState } from 'react';
import { Compass, Layers, Mountain, Search } from 'lucide-react';
import { normalizeLookupKey } from '../lib/deckInsights';
import { ManaCostPips, ManaText } from './ManaPips';
import type {
  CardGuideCategory,
  CardGuideEntry,
  DeckCard,
  DeckCardGuide,
  NormalizedDeck,
  ScryfallCard,
} from '../schema/deckSchema';

interface CardGuideTabProps {
  deck: NormalizedDeck;
  cardGuide: DeckCardGuide;
  scryfallMap: Record<string, ScryfallCard>;
  onOpenCard: (cardName: string, roles?: string[]) => void;
}

const BASIC_LAND_NAMES = new Set(['Plains', 'Island', 'Swamp', 'Mountain', 'Forest']);

const CATEGORY_ORDER: { key: CardGuideCategory; label: string; shortLabel: string }[] = [
  { key: 'commander', label: 'Commander', shortLabel: 'Commander' },
  { key: 'special_land', label: 'Special & Utility Lands', shortLabel: 'Special Lands' },
  { key: 'finisher_threat', label: 'Finishers & Threats', shortLabel: 'Finishers' },
  { key: 'engine_synergy', label: 'Engines & Synergy', shortLabel: 'Engines' },
  { key: 'tutor', label: 'Tutors', shortLabel: 'Tutors' },
  { key: 'ramp_fixing', label: 'Ramp & Mana Fixing', shortLabel: 'Ramp & Fixing' },
  { key: 'draw_advantage', label: 'Draw & Card Advantage', shortLabel: 'Draw' },
  { key: 'interaction_protection', label: 'Interaction & Protection', shortLabel: 'Interaction' },
  { key: 'sideboard', label: 'Sideboard', shortLabel: 'Sideboard' },
];

interface EnrichedGuideItem {
  key: string;
  entry: CardGuideEntry;
  qty: number;
  manaCost: string;
  typeLine: string;
  roles: string[];
  cmc: number;
}

export const CardGuideTab: React.FC<CardGuideTabProps> = ({
  deck,
  cardGuide,
  scryfallMap,
  onOpenCard,
}) => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | CardGuideCategory>('all');

  const { basicLands, cardLookup } = useMemo(() => {
    const basics: { name: string; qty: number }[] = [];
    const lookup = new Map<string, DeckCard>();
    const pool = deck.commander
      ? [deck.commander, ...deck.cards, ...deck.sideboard]
      : [...deck.cards, ...deck.sideboard];
    for (const c of pool) {
      if (BASIC_LAND_NAMES.has(c.name)) {
        const existing = basics.find((b) => b.name === c.name);
        if (existing) existing.qty += c.qty;
        else basics.push({ name: c.name, qty: c.qty });
        continue;
      }
      const k = normalizeLookupKey(c.name);
      const prev = lookup.get(k);
      if (!prev) {
        lookup.set(k, { ...c });
      } else if (c.zone === prev.zone) {
        lookup.set(k, { ...prev, qty: prev.qty + c.qty });
      }
    }
    return { basicLands: basics, cardLookup: lookup };
  }, [deck]);

  const enrichedItems = useMemo<EnrichedGuideItem[]>(() => {
    const out: EnrichedGuideItem[] = [];
    for (const [k, entry] of Object.entries(cardGuide.entries)) {
      const dc = cardLookup.get(normalizeLookupKey(entry.cardName)) ?? cardLookup.get(k);
      const sn =
        scryfallMap[normalizeLookupKey(entry.cardName)] ??
        scryfallMap[normalizeLookupKey(entry.cardName.split(' // ')[0])];
      out.push({
        key: k,
        entry,
        qty: dc?.qty ?? 1,
        manaCost: dc?.manaCost || sn?.manaCost || '',
        typeLine: dc?.typeLine || sn?.typeLine || '',
        roles: dc?.roles ?? [],
        cmc: dc?.cmc ?? sn?.cmc ?? 0,
      });
    }
    return out;
  }, [cardGuide.entries, cardLookup, scryfallMap]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<CardGuideCategory, number>();
    for (const item of enrichedItems) {
      counts.set(item.entry.category, (counts.get(item.entry.category) ?? 0) + 1);
    }
    return counts;
  }, [enrichedItems]);

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups: { key: CardGuideCategory; label: string; items: EnrichedGuideItem[] }[] = [];
    for (const cat of CATEGORY_ORDER) {
      if (activeCategory !== 'all' && activeCategory !== cat.key) continue;
      const items = enrichedItems
        .filter((item) => {
          if (item.entry.category !== cat.key) return false;
          if (!q) return true;
          return (
            item.entry.cardName.toLowerCase().includes(q) ||
            item.entry.purpose.toLowerCase().includes(q) ||
            (item.entry.playTip ?? '').toLowerCase().includes(q) ||
            item.typeLine.toLowerCase().includes(q)
          );
        })
        .sort((a, b) => a.entry.cardName.localeCompare(b.entry.cardName));
      if (items.length > 0) {
        groups.push({ key: cat.key, label: cat.label, items });
      }
    }
    return groups;
  }, [enrichedItems, query, activeCategory]);

  const visibleTotal = useMemo(
    () => grouped.reduce((sum, g) => sum + g.items.length, 0),
    [grouped],
  );

  return (
    <div className="space-y-4">
      {/* Mana Base & Special Lands Overview */}
      <section className="rounded-xl border border-gold-500/30 bg-slatecard p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <Mountain className="h-4 w-4" />
          Mana Base & Land Plan
        </div>
        <p className="text-xs leading-relaxed text-slate-200">
          <ManaText text={cardGuide.manaBaseSummary} />
        </p>
        {basicLands.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Layers className="h-3 w-3" /> Basics:
            </span>
            {basicLands.map((b) => (
              <span
                key={b.name}
                className="rounded-md border border-slate-700 bg-obsidian/70 px-2 py-0.5 text-slate-200 tabular-nums"
              >
                {b.name} ({b.qty}x)
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-2.5 text-[11px] text-amber-300">
            Zero basic lands in this list - keep an eye out for non-basic hate and fetch targets.
          </p>
        )}
      </section>

      {/* Search & Category Filter Chips */}
      <section className="space-y-2.5 rounded-xl border border-slate-800 bg-slatecard p-3.5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search card guide"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search card, land, purpose, or play tip..."
            className="w-full rounded-lg border border-slate-700 bg-obsidian/70 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`whitespace-nowrap rounded-lg border px-2.5 py-1 ${
              activeCategory === 'all'
                ? 'border-gold-500/50 bg-gold-500/15 font-semibold text-gold-400'
                : 'border-slate-800 bg-obsidian/50 text-slate-300 hover:border-slate-600'
            }`}
          >
            All ({enrichedItems.length})
          </button>
          {CATEGORY_ORDER.filter((c) => (categoryCounts.get(c.key) ?? 0) > 0).map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`whitespace-nowrap rounded-lg border px-2.5 py-1 ${
                activeCategory === cat.key
                  ? 'border-gold-500/50 bg-gold-500/15 font-semibold text-gold-400'
                  : 'border-slate-800 bg-obsidian/50 text-slate-300 hover:border-slate-600'
              }`}
            >
              {cat.shortLabel} ({categoryCounts.get(cat.key)})
            </button>
          ))}
        </div>
      </section>

      {/* Grouped Card Guide Sections */}
      {visibleTotal === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slatecard p-6 text-center text-sm text-slate-400">
          No card guide entries match your search.
        </div>
      ) : (
        <div className="space-y-4">
          {grouped.map((group) => {
            const isLandGroup = group.key === 'special_land';
            return (
              <section key={group.key} className="rounded-xl border border-slate-800 bg-slatecard p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h4 className="flex items-center gap-2 font-display text-base font-semibold text-gold-400">
                    {isLandGroup && <Mountain className="h-4 w-4" />}
                    {group.label}
                  </h4>
                  <span className="rounded bg-panel px-2 py-0.5 font-mono text-[11px] text-slate-300 tabular-nums">
                    {group.items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {group.items.map(({ key, entry, qty, manaCost, typeLine, roles }) => (
                    <article
                      key={key}
                      className={`offscreen-defer rounded-lg border p-3 ${
                        isLandGroup
                          ? 'border-amber-500/20 bg-obsidian/65'
                          : 'border-slate-800 bg-obsidian/55'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenCard(entry.cardName, roles)}
                            className="text-left text-sm font-semibold text-slate-100 hover:text-gold-400"
                          >
                            {entry.cardName}
                          </button>
                          {qty > 1 && (
                            <span className="rounded border border-slate-700 bg-panel px-1.5 py-0.5 text-[10px] font-medium text-slate-300 tabular-nums">
                              {qty}x
                            </span>
                          )}
                          {manaCost && <ManaCostPips manaCost={manaCost} size="sm" />}
                        </div>
                        <span className="text-[11px] text-slate-400">{typeLine}</span>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                        <ManaText text={entry.purpose} />
                      </p>

                      {entry.playTip && (
                        <div
                          className={`mt-2 flex items-start gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] leading-relaxed ${
                            isLandGroup
                              ? 'border-gold-500/30 bg-gold-500/10 text-amber-100'
                              : 'border-sky-500/25 bg-sky-950/30 text-sky-200'
                          }`}
                        >
                          <Compass
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isLandGroup ? 'text-gold-400' : 'text-sky-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            <strong className={isLandGroup ? 'text-gold-400' : 'text-sky-300'}>
                              {isLandGroup ? 'When & how to play:' : 'Play tip:'}
                            </strong>{' '}
                            <ManaText text={entry.playTip} />
                          </span>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

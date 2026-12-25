import React, { useMemo, useState } from 'react';
import { PackageSearch, Search } from 'lucide-react';
import { normalizeLookupKey } from '../lib/deckInsights';
import { ManaCostPips } from './ManaPips';
import type {
  InventoryCard,
  InventorySeedPayload,
  NormalizedDeck,
  ScryfallCard,
} from '../schema/deckSchema';

interface CardFinderViewProps {
  inventory: InventorySeedPayload;
  decks: NormalizedDeck[];
  scryfallMap: Record<string, ScryfallCard>;
  onOpenCard: (cardName: string, fallbackCard?: ScryfallCard) => void;
  onSelectDeck: (deckId: string) => void;
}

type StatusFilter = 'all' | 'in_decks' | 'spares' | 'multi_deck' | 'print_list';
type FinderSort = 'name' | 'owned' | 'spares';

const PAGE_CAP = 80;

function buildFallbackScryfallCard(card: InventoryCard): ScryfallCard {
  const searchUri = `https://scryfall.com/search?q=${encodeURIComponent(`!"${card.name}"`)}`;
  return {
    oracleId: '',
    scryfallId: '',
    name: card.name,
    manaCost: card.manaCost,
    cmc: 0,
    typeLine: card.typeLine || 'Magic card',
    oracleText: 'Not currently in any of your 9 paper decks, so full rules text is not cached offline. Tap "View on Scryfall" below for rulings and prints.',
    colors: card.colors,
    colorIdentity: card.colors,
    keywords: [],
    producedMana: [],
    setCode: '',
    setName: card.setName,
    collectorNumber: '',
    rarity: card.rarity,
    legalities: {},
    imageNormal: '',
    imageArtCrop: '',
    edhrecRank: null,
    scryfallUri: searchUri,
    faces: [],
  };
}

export const CardFinderView: React.FC<CardFinderViewProps> = ({
  inventory,
  decks,
  scryfallMap,
  onOpenCard,
  onSelectDeck,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [deckFilter, setDeckFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<FinderSort>('name');
  const [showAll, setShowAll] = useState(false);

  const filterCounts = useMemo(() => {
    let inDecks = 0;
    let spares = 0;
    let multiDeck = 0;
    let printList = 0;
    for (const c of inventory.cards) {
      if (c.inDecksQty > 0) inDecks += 1;
      if (c.spareQty > 0) spares += 1;
      const distinctDecks = new Set(c.assignedDecks.map((a) => a.deckId));
      if (distinctDecks.size > 1) multiDeck += 1;
      if (c.printListQty > 0) printList += 1;
    }
    return {
      all: inventory.cards.length,
      in_decks: inDecks,
      spares,
      multi_deck: multiDeck,
      print_list: printList,
    };
  }, [inventory.cards]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = inventory.cards.filter((card) => {
      if (statusFilter === 'in_decks' && card.inDecksQty === 0) return false;
      if (statusFilter === 'spares' && card.spareQty === 0) return false;
      if (statusFilter === 'multi_deck') {
        const uniqueDecks = new Set(card.assignedDecks.map((a) => a.deckId));
        if (uniqueDecks.size < 2) return false;
      }
      if (statusFilter === 'print_list' && card.printListQty === 0) return false;

      if (deckFilter === 'unassigned') {
        if (card.assignedDecks.length > 0) return false;
      } else if (deckFilter !== 'all') {
        if (!card.assignedDecks.some((a) => a.deckId === deckFilter)) return false;
      }

      if (!q) return true;
      if (card.name.toLowerCase().includes(q)) return true;
      if (card.typeLine.toLowerCase().includes(q)) return true;
      if (card.assignedDecks.some((a) => a.deckName.toLowerCase().includes(q))) return true;
      const snap =
        scryfallMap[normalizeLookupKey(card.name)] ??
        scryfallMap[normalizeLookupKey(card.name.split(' // ')[0])];
      if (snap?.oracleText && snap.oracleText.toLowerCase().includes(q)) return true;
      return false;
    });

    return list.sort((a, b) => {
      if (sortBy === 'owned') {
        if (b.ownedQty !== a.ownedQty) return b.ownedQty - a.ownedQty;
      } else if (sortBy === 'spares') {
        if (b.spareQty !== a.spareQty) return b.spareQty - a.spareQty;
      }
      return a.name.localeCompare(b.name);
    });
  }, [inventory.cards, query, statusFilter, deckFilter, sortBy, scryfallMap]);

  const visible = showAll ? filtered : filtered.slice(0, PAGE_CAP);
  const deckOptions = useMemo(
    () => decks.map((d) => ({ id: d.id, name: d.name })).sort((a, b) => a.name.localeCompare(b.name)),
    [decks],
  );

  const handleCardClick = (card: InventoryCard) => {
    const snap =
      scryfallMap[normalizeLookupKey(card.name)] ??
      scryfallMap[normalizeLookupKey(card.name.split(' // ')[0])];
    onOpenCard(card.name, snap ? undefined : buildFallbackScryfallCard(card));
  };

  return (
    <div className="space-y-4">
      {/* Compact Collection Summary */}
      <section className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { label: 'Unique Cards', value: inventory.stats.uniqueCards, tone: 'text-slate-100' },
          { label: 'Owned Copies', value: inventory.stats.totalOwnedCopies, tone: 'text-gold-400' },
          { label: 'In Active Decks', value: inventory.stats.assignedCopies, tone: 'text-sky-300' },
          { label: 'Unassigned Spares', value: inventory.stats.spareCopies, tone: 'text-emerald-300' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-800 bg-slatecard px-3 py-2.5">
            <div className="text-[11px] text-slate-400">{stat.label}</div>
            <div className={`mt-0.5 font-mono text-lg font-bold tabular-nums ${stat.tone}`}>
              {stat.value}
            </div>
          </div>
        ))}
      </section>

      {/* Search, Deck Selector & Sort */}
      <section className="space-y-2.5 rounded-xl border border-slate-800 bg-slatecard p-3.5">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search collection cards"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowAll(false);
              }}
              placeholder="Search all cards by name, type, deck, or rules text..."
              className="w-full rounded-lg border border-slate-700 bg-obsidian/70 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2">
            <select
              aria-label="Filter by deck"
              value={deckFilter}
              onChange={(e) => {
                setDeckFilter(e.target.value);
                setShowAll(false);
              }}
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-obsidian/70 px-2.5 py-2 text-xs text-slate-200 focus:border-gold-500 focus:outline-none sm:flex-initial"
            >
              <option value="all">All Decks</option>
              <option value="unassigned">Unassigned Only</option>
              {deckOptions.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <select
              aria-label="Sort collection cards"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as FinderSort)}
              className="shrink-0 rounded-lg border border-slate-700 bg-obsidian/70 px-2.5 py-2 text-xs text-slate-200 focus:border-gold-500 focus:outline-none"
            >
              <option value="name">Sort: Name</option>
              <option value="owned">Sort: Most Owned</option>
              <option value="spares">Sort: Most Spares</option>
            </select>
          </div>
        </div>

        {/* Status Filter Chips */}
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(
            [
              ['all', `All (${filterCounts.all})`],
              ['in_decks', `In Decks (${filterCounts.in_decks})`],
              ['spares', `Spares (${filterCounts.spares})`],
              ['multi_deck', `Multi-Deck (${filterCounts.multi_deck})`],
              ['print_list', `Print List (${filterCounts.print_list})`],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setStatusFilter(val);
                setShowAll(false);
              }}
              className={`whitespace-nowrap rounded-lg border px-2.5 py-1 ${
                statusFilter === val
                  ? 'border-gold-500/50 bg-gold-500/15 font-semibold text-gold-400'
                  : 'border-slate-800 bg-obsidian/50 text-slate-300 hover:border-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <PackageSearch className="h-3.5 w-3.5 text-gold-400" />
          <span className="tabular-nums">{filtered.length}</span> matching cards
        </span>
        {filtered.length > visible.length && (
          <span className="tabular-nums">Showing first {visible.length}</span>
        )}
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slatecard p-6 text-center text-sm text-slate-400">
          No cards match your search or filters.
        </div>
      ) : (
        <div className="space-y-2">
          {visible.map((card) => (
            <div
              key={card.cardKey}
              className="offscreen-defer rounded-xl border border-slate-800 bg-slatecard p-3 transition hover:border-slate-700"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCardClick(card)}
                      className="text-left font-semibold text-slate-100 hover:text-gold-400"
                    >
                      {card.name}
                    </button>
                    {card.manaCost && <ManaCostPips manaCost={card.manaCost} size="sm" />}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {card.typeLine || 'Card'}
                    {card.setName ? `, ${card.setName}` : ''}
                  </div>
                </div>

                {/* Copy Count Badges */}
                <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5 text-[11px]">
                  {card.ownedQty > 0 ? (
                    <span className="rounded-md border border-gold-500/40 bg-gold-500/15 px-2 py-0.5 font-medium text-gold-400 tabular-nums">
                      {card.ownedQty} owned
                    </span>
                  ) : (
                    <span className="rounded-md border border-sky-500/40 bg-sky-500/15 px-2 py-0.5 font-medium text-sky-300 tabular-nums">
                      {card.printListQty} print list
                    </span>
                  )}
                  {card.spareQty > 0 && (
                    <span className="rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-300 tabular-nums">
                      {card.spareQty} spare
                    </span>
                  )}
                </div>
              </div>

              {/* Deck Assignment Chips */}
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {card.assignedDecks.length === 0 ? (
                  <span className="text-[11px] text-slate-500">Unassigned (spare binder)</span>
                ) : (
                  card.assignedDecks.map((asgn) => {
                    const zoneTag =
                      asgn.zone === 'commander'
                        ? ' Cmdr'
                        : asgn.zone === 'sideboard'
                          ? ' SB'
                          : '';
                    const qtyTag = asgn.qty > 1 ? ` (${asgn.qty}x${zoneTag})` : zoneTag ? ` (${zoneTag.trim()})` : '';
                    const isPrintList = asgn.paperStatus === 'print_list';
                    return (
                      <button
                        key={`${asgn.deckId}-${asgn.zone}`}
                        type="button"
                        onClick={() => onSelectDeck(asgn.deckId)}
                        className={`rounded-md border px-2 py-0.5 text-[11px] transition ${
                          isPrintList
                            ? 'border-sky-500/35 bg-sky-950/35 text-sky-300 hover:border-sky-400/70'
                            : 'border-slate-700 bg-obsidian/70 text-slate-200 hover:border-gold-500/50 hover:text-gold-400'
                        }`}
                      >
                        {asgn.deckName}
                        {qtyTag}
                        {isPrintList ? ' - Print list' : ''}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ))}

          {!showAll && filtered.length > PAGE_CAP && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="rounded-lg border border-gold-500/40 bg-gold-500/10 px-4 py-2 text-xs font-semibold text-gold-400 hover:bg-gold-500/20"
              >
                Show all {filtered.length} matching cards
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

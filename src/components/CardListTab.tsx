import React, { useEffect, useMemo, useState } from 'react';
import { LayoutList, Layers, Search } from 'lucide-react';
import { normalizeLookupKey } from '../lib/deckInsights';
import type { DeckCard, NormalizedDeck, ScryfallCard } from '../schema/deckSchema';
import { ManaCostPips } from './ManaPips';

interface CardListTabProps {
  deck: NormalizedDeck;
  scryfallMap: Record<string, ScryfallCard>;
  initialRole?: string;
  onClearInitialRole?: () => void;
  onOpenCard: (cardName: string, roles?: string[]) => void;
}

const TYPE_GROUP_ORDER = [
  'Commander',
  'Creatures',
  'Planeswalkers',
  'Instants',
  'Sorceries',
  'Artifacts',
  'Enchantments',
  'Battles',
  'Lands',
  'Other',
  'Sideboard',
] as const;

type TypeGroup = (typeof TYPE_GROUP_ORDER)[number];

function classifyCardGroup(card: DeckCard): TypeGroup {
  if (card.zone === 'commander') return 'Commander';
  if (card.zone === 'sideboard') return 'Sideboard';
  const t = card.typeLine.toLowerCase();
  if (t.includes('creature')) return 'Creatures';
  if (t.includes('planeswalker')) return 'Planeswalkers';
  if (t.includes('instant')) return 'Instants';
  if (t.includes('sorcery')) return 'Sorceries';
  if (t.includes('artifact')) return 'Artifacts';
  if (t.includes('enchantment')) return 'Enchantments';
  if (t.includes('battle')) return 'Battles';
  if (t.includes('land')) return 'Lands';
  return 'Other';
}

export const CardListTab: React.FC<CardListTabProps> = ({
  deck,
  scryfallMap,
  initialRole,
  onClearInitialRole,
  onOpenCard,
}) => {
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState<'all' | 'main' | 'sideboard'>('all');
  const [role, setRole] = useState(initialRole || 'all');
  const [viewMode, setViewMode] = useState<'type' | 'mana'>('type');

  useEffect(() => {
    if (initialRole) {
      setRole(initialRole);
      onClearInitialRole?.();
    }
  }, [initialRole, onClearInitialRole]);

  const combinedCards = useMemo<DeckCard[]>(() => {
    const out: DeckCard[] = [];
    if (deck.commander && zone !== 'sideboard') out.push(deck.commander);
    if (zone !== 'sideboard') out.push(...deck.cards);
    if (zone !== 'main') out.push(...deck.sideboard);
    return out;
  }, [deck, zone]);

  // Dynamic role counts derived strictly from the cards in the active zone
  const roleOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of combinedCards) {
      for (const r of c.roles) {
        counts.set(r, (counts.get(r) ?? 0) + c.qty);
      }
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [combinedCards]);

  // Reset role filter cleanly if switching decks/zones removes the selected role
  useEffect(() => {
    if (role !== 'all' && !roleOptions.some(([r]) => r === role)) {
      setRole('all');
    }
  }, [role, roleOptions]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return combinedCards
      .filter((c) => {
        if (role !== 'all' && !c.roles.includes(role)) return false;
        if (!q) return true;
        const oracle =
          scryfallMap[c.cardKey]?.oracleText ??
          scryfallMap[normalizeLookupKey(c.name.split(' // ')[0])]?.oracleText ??
          '';
        return (
          c.name.toLowerCase().includes(q) ||
          c.typeLine.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)) ||
          c.roles.some((r) => r.includes(q)) ||
          oracle.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.zone === 'commander') return -1;
        if (b.zone === 'commander') return 1;
        if (a.zone !== b.zone) return a.zone === 'main' ? -1 : 1;
        if (a.cmc !== b.cmc) return a.cmc - b.cmc;
        return a.name.localeCompare(b.name);
      });
  }, [combinedCards, query, role, scryfallMap]);

  const grouped = useMemo(() => {
    const map = new Map<TypeGroup, DeckCard[]>();
    for (const c of filtered) {
      const grp = classifyCardGroup(c);
      if (!map.has(grp)) map.set(grp, []);
      map.get(grp)!.push(c);
    }
    return TYPE_GROUP_ORDER.filter((g) => map.has(g)).map((g) => {
      const cards = map.get(g)!;
      return {
        group: g,
        cards,
        count: cards.reduce((s, c) => s + c.qty, 0),
      };
    });
  }, [filtered]);

  const totalShown = filtered.reduce((s, c) => s + c.qty, 0);

  const renderCardRow = (card: DeckCard) => (
    <button
      key={`${card.zone}-${card.cardKey}`}
      type="button"
      onClick={() => onOpenCard(card.name, card.roles)}
      className="offscreen-defer flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-panel/80"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold text-gold-400 tabular-nums">{card.qty}×</span>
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
  );

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-800 bg-slatecard p-3 space-y-2.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              aria-label="Search cards, types, keywords, or oracle text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, type, or rules text (e.g. treasure, goad)..."
              className="w-full rounded-lg border border-slate-700 bg-obsidian py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div
            className="inline-flex shrink-0 rounded-lg border border-slate-700 bg-obsidian p-0.5 text-xs"
            role="group"
            aria-label="Card list grouping"
          >
            <button
              type="button"
              onClick={() => setViewMode('type')}
              aria-pressed={viewMode === 'type'}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 font-medium transition ${
                viewMode === 'type' ? 'bg-gold-500/20 text-gold-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" /> By Type
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mana')}
              aria-pressed={viewMode === 'mana'}
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5 font-medium transition ${
                viewMode === 'mana' ? 'bg-gold-500/20 text-gold-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" /> By Mana
            </button>
          </div>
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
          <button
            type="button"
            onClick={() => setRole('all')}
            className={`rounded-md border px-2 py-0.5 ${
              role === 'all'
                ? 'border-gold-500/50 bg-gold-500/15 text-gold-400 font-semibold'
                : 'border-slate-800 bg-obsidian/70 text-slate-400 hover:text-slate-200'
            }`}
          >
            All
          </button>
          {roleOptions.map(([r, cnt]) => (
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
              {r.replace('_', ' ')} <span className="font-mono opacity-80">({cnt})</span>
            </button>
          ))}
        </div>
        <div className="text-[11px] text-slate-400">
          Showing <strong className="font-mono text-slate-200 tabular-nums">{totalShown}</strong> cards ({filtered.length}{' '}
          entries)
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slatecard p-6 text-center text-xs text-slate-400">
          No cards match your current filter.
        </div>
      ) : viewMode === 'type' ? (
        <div className="space-y-3">
          {grouped.map(({ group, cards, count }) => (
            <section
              key={group}
              className="overflow-hidden rounded-xl border border-slate-800 bg-slatecard"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 bg-obsidian/60 px-3.5 py-2">
                <h4 className="font-display text-sm font-semibold text-gold-400">{group}</h4>
                <span className="rounded bg-panel px-2 py-0.5 font-mono text-[11px] text-slate-300 tabular-nums">
                  {count}
                </span>
              </div>
              <div className="divide-y divide-slate-800/80">{cards.map(renderCardRow)}</div>
            </section>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800 bg-slatecard">
          {filtered.map(renderCardRow)}
        </div>
      )}
    </div>
  );
};

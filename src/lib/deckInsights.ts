import type { DeckCard, NormalizedDeck, ScryfallCard } from '../schema/deckSchema';

export const MANA_COLORS = ['W', 'U', 'B', 'R', 'G'] as const;
export type ManaColor = (typeof MANA_COLORS)[number];

export const COLOR_LABELS: Record<ManaColor | 'C', string> = {
  W: 'White',
  U: 'Blue',
  B: 'Black',
  R: 'Red',
  G: 'Green',
  C: 'Colorless',
};

export interface ManaCurvePoint {
  bucket: string;
  count: number;
}

export interface ColorBalanceRow {
  color: ManaColor;
  pips: number;
  sources: number;
  pipShare: number;
  sourceShare: number;
}

export function normalizeLookupKey(name: string): string {
  return name.replace(/[\u2018\u2019]/g, "'").trim().replace(/\s+/g, ' ').toLowerCase();
}

export function countDeckCards(cards: DeckCard[]): number {
  return cards.reduce((sum, c) => sum + c.qty, 0);
}

export function isLandCard(card: Pick<DeckCard, 'typeLine' | 'roles'>): boolean {
  return card.typeLine.toLowerCase().includes('land') || card.roles.includes('land');
}

export function computeManaCurve(cards: DeckCard[]): ManaCurvePoint[] {
  const buckets: Record<string, number> = {
    '0': 0,
    '1': 0,
    '2': 0,
    '3': 0,
    '4': 0,
    '5': 0,
    '6': 0,
    '7+': 0,
  };
  for (const card of cards) {
    if (isLandCard(card)) continue;
    const cmc = Math.max(0, Math.floor(card.cmc));
    const bucket = cmc >= 7 ? '7+' : String(cmc);
    buckets[bucket] = (buckets[bucket] ?? 0) + card.qty;
  }
  return Object.entries(buckets).map(([bucket, count]) => ({ bucket, count }));
}

export function computeAverageCmc(cards: DeckCard[]): number {
  let total = 0;
  let count = 0;
  for (const card of cards) {
    if (isLandCard(card)) continue;
    total += card.cmc * card.qty;
    count += card.qty;
  }
  return count > 0 ? Math.round((total / count) * 100) / 100 : 0;
}

export function computeColorBalance(
  cards: DeckCard[],
  scryfallMap: Record<string, ScryfallCard>,
  allowedColors?: string[],
): ColorBalanceRow[] {
  const pips: Record<ManaColor, number> = { W: 0, U: 0, B: 0, R: 0, G: 0 };
  const sources: Record<ManaColor, number> = { W: 0, U: 0, B: 0, R: 0, G: 0 };
  const allowedSet =
    allowedColors && allowedColors.length > 0
      ? new Set(allowedColors.map((c) => c.toUpperCase()))
      : null;

  for (const card of cards) {
    if (!isLandCard(card)) {
      const symbolRegex = /\{([^}]+)\}/g;
      let match: RegExpExecArray | null;
      while ((match = symbolRegex.exec(card.manaCost)) !== null) {
        const sym = match[1].toUpperCase();
        for (const color of MANA_COLORS) {
          if (sym.includes(color)) {
            pips[color] += card.qty;
          }
        }
      }
      continue;
    }

    const snap = scryfallMap[card.cardKey];
    const produced = new Set<string>(snap?.producedMana ?? []);
    if (produced.size === 0) {
      for (const c of card.colorIdentity) {
        produced.add(c);
      }
      const lowerText = (snap?.oracleText ?? '').toLowerCase();
      if (lowerText.includes('any color') || lowerText.includes('commander\'s color identity')) {
        for (const c of MANA_COLORS) produced.add(c);
      }
    }
    for (const color of MANA_COLORS) {
      if (allowedSet && !allowedSet.has(color)) continue;
      if (produced.has(color)) {
        sources[color] += card.qty;
      }
    }
  }

  const totalPips = MANA_COLORS.reduce((s, c) => s + pips[c], 0);
  const totalSources = MANA_COLORS.reduce((s, c) => s + sources[c], 0);

  return MANA_COLORS.filter((c) => {
    if (allowedSet && !allowedSet.has(c)) return false;
    return pips[c] > 0 || sources[c] > 0;
  }).map((color) => ({
    color,
    pips: pips[color],
    sources: sources[color],
    pipShare: totalPips > 0 ? pips[color] / totalPips : 0,
    sourceShare: totalSources > 0 ? sources[color] / totalSources : 0,
  }));
}

export function computeRoleCounts(cards: DeckCard[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const card of cards) {
    for (const role of card.roles) {
      counts[role] = (counts[role] ?? 0) + card.qty;
    }
  }
  return counts;
}

export function computeTypeBreakdown(cards: DeckCard[]): { label: string; count: number }[] {
  const buckets = new Map<string, number>();
  for (const card of cards) {
    const t = card.typeLine.toLowerCase();
    let label = 'Other';
    if (t.includes('creature')) label = 'Creature';
    else if (t.includes('instant')) label = 'Instant';
    else if (t.includes('sorcery')) label = 'Sorcery';
    else if (t.includes('artifact')) label = 'Artifact';
    else if (t.includes('enchantment')) label = 'Enchantment';
    else if (t.includes('planeswalker')) label = 'Planeswalker';
    else if (t.includes('battle')) label = 'Battle';
    else if (t.includes('land')) label = 'Land';
    buckets.set(label, (buckets.get(label) ?? 0) + card.qty);
  }
  return Array.from(buckets.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) return Number.NEGATIVE_INFINITY;
  if (k === 0 || k === n) return 0;
  const eff = Math.min(k, n - k);
  let sum = 0;
  for (let i = 1; i <= eff; i++) {
    sum += Math.log(n - eff + i) - Math.log(i);
  }
  return sum;
}

/** Exact hypergeometric probability P(X >= minHits) computed in log-space (no overflow). */
export function hypergeometricAtLeast(
  populationSize: number,
  successesInPop: number,
  sampleSize: number,
  minHits: number,
): number {
  if (minHits <= 0) return 1;
  const N = Math.max(0, Math.floor(populationSize));
  const K = Math.max(0, Math.min(N, Math.floor(successesInPop)));
  const n = Math.max(0, Math.min(N, Math.floor(sampleSize)));
  const target = Math.floor(minHits);
  if (target > K || target > n) return 0;

  const logDenom = logChoose(N, n);
  const maxHit = Math.min(K, n);
  let prob = 0;
  for (let k = target; k <= maxHit; k++) {
    const logP = logChoose(K, k) + logChoose(N - K, n - k) - logDenom;
    prob += Math.exp(logP);
  }
  return Math.max(0, Math.min(1, prob));
}

export function expandDeckCards(cards: DeckCard[]): DeckCard[] {
  const expanded: DeckCard[] = [];
  for (const card of cards) {
    for (let i = 0; i < card.qty; i++) {
      expanded.push({ ...card, qty: 1 });
    }
  }
  return expanded;
}

export interface OpeningHandOptions {
  colorIdentity?: string[];
  scryfallMap?: Record<string, ScryfallCard>;
}

export interface OpeningHandSample {
  hand: DeckCard[];
  nextDraws: DeckCard[];
  mulliganCount: number;
  bottomCount: number;
  landCount: number;
  avgNonLandCmc: number;
  hasEarlyPlay: boolean;
  hasRampOrDraw: boolean;
  producedColorsInHand: string[];
  missingColors: string[];
}

export function sampleOpeningHand(
  cards: DeckCard[],
  mulliganCount = 0,
  rng: () => number = Math.random,
  options?: OpeningHandOptions,
): OpeningHandSample {
  const pool = expandDeckCards(cards);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const hand = pool.slice(0, 7);
  const nextDraws = pool.slice(7, 12);
  const lands = hand.filter(isLandCard);
  const nonLands = hand.filter((c) => !isLandCard(c));
  const avgNonLandCmc =
    nonLands.length > 0
      ? Math.round((nonLands.reduce((s, c) => s + c.cmc, 0) / nonLands.length) * 100) / 100
      : 0;
  const hasEarlyPlay = nonLands.some((c) => c.cmc <= 2);
  const hasRampOrDraw = nonLands.some((c) => c.roles.includes('ramp') || c.roles.includes('draw'));

  const allowedColors = (options?.colorIdentity ?? []).map((c) => c.toUpperCase());
  const allowedSet = allowedColors.length > 0 ? new Set(allowedColors) : null;
  const producedSet = new Set<string>();
  const scryfallMap = options?.scryfallMap;

  const addProducedFromCard = (card: DeckCard) => {
    const snap = scryfallMap?.[card.cardKey];
    const produced = snap?.producedMana ?? [];
    if (produced.length > 0) {
      for (const c of produced) {
        const up = c.toUpperCase();
        if (up !== 'C' && (!allowedSet || allowedSet.has(up))) {
          producedSet.add(up);
        }
      }
      return;
    }
    const lowerText = (snap?.oracleText ?? '').toLowerCase();
    if (
      lowerText.includes('any color') ||
      lowerText.includes("commander's color identity") ||
      lowerText.includes('search your library for a')
    ) {
      if (allowedSet) {
        for (const c of allowedSet) producedSet.add(c);
      } else {
        for (const c of MANA_COLORS) producedSet.add(c);
      }
      return;
    }
    for (const c of card.colorIdentity) {
      const up = c.toUpperCase();
      if (!allowedSet || allowedSet.has(up)) {
        producedSet.add(up);
      }
    }
  };

  const landProducedSet = new Set<string>();
  for (const land of lands) {
    const before = new Set(producedSet);
    addProducedFromCard(land);
    for (const c of producedSet) {
      if (!before.has(c)) landProducedSet.add(c);
    }
    // Also ensure already-known colors produced by this land are tracked
    const snap = scryfallMap?.[land.cardKey];
    if (snap?.producedMana?.length) {
      for (const c of snap.producedMana) {
        const up = c.toUpperCase();
        if (up !== 'C' && (!allowedSet || allowedSet.has(up))) landProducedSet.add(up);
      }
    }
  }
  for (const rock of nonLands) {
    if (rock.cmc <= 2 && rock.roles.includes('ramp') && rock.typeLine.toLowerCase().includes('artifact')) {
      addProducedFromCard(rock);
    }
  }

  const orderedAllowed = MANA_COLORS.filter((c) => !allowedSet || allowedSet.has(c));
  const producedColorsInHand = orderedAllowed.filter((c) => producedSet.has(c));
  const missingColors =
    allowedSet && allowedColors.length > 0
      ? orderedAllowed.filter((c) => !landProducedSet.has(c))
      : [];

  return {
    hand,
    nextDraws,
    mulliganCount,
    bottomCount: Math.min(mulliganCount, hand.length),
    landCount: lands.length,
    avgNonLandCmc,
    hasEarlyPlay,
    hasRampOrDraw,
    producedColorsInHand,
    missingColors,
  };
}

export function getDeckCoverCard(
  deck: NormalizedDeck,
  scryfallMap: Record<string, ScryfallCard>,
): ScryfallCard | null {
  const lookup = (name: string): ScryfallCard | null => {
    const k = normalizeLookupKey(name);
    return (
      scryfallMap[k] ??
      scryfallMap[normalizeLookupKey(name.split(' // ')[0])] ??
      null
    );
  };
  if (deck.commander) {
    return lookup(deck.commander.name);
  }
  for (const preferred of [
    'sheoldred, the apocalypse',
    'fable of the mirror-breaker // reflection of kiki-jiki',
    'thoughtseize',
  ]) {
    if (scryfallMap[preferred]) return scryfallMap[preferred];
  }
  const firstNonLand = deck.cards.find((c) => !isLandCard(c)) ?? deck.cards[0];
  return firstNonLand ? lookup(firstNonLand.name) : null;
}

/**
 * Non-destructively previews pending print-list buffs applied onto a decklist.
 * Supports multi-copy cuts like `"2x Liliana of the Veil"`.
 */
export function applyPendingUpgrades(
  deck: NormalizedDeck,
  scryfallMap: Record<string, ScryfallCard>,
  appliedKeys?: Set<string>,
): NormalizedDeck {
  const activeUpgrades = deck.pendingUpgrades.filter(
    (up) => !appliedKeys || appliedKeys.has(up.cardKey),
  );
  if (activeUpgrades.length === 0) return deck;

  const cards = deck.cards.map((c) => ({ ...c }));

  for (const up of activeUpgrades) {
    // Remove suggested cut first when present
    if (up.suggestedCut) {
      const cutMatch = up.suggestedCut.trim().match(/^(?:(\d+)\s*x\s+)?(.+)$/i);
      const cutQty = cutMatch?.[1] ? parseInt(cutMatch[1], 10) : up.qty;
      const cutName = cutMatch?.[2] ?? up.suggestedCut;
      const cutKey = normalizeLookupKey(cutName);
      const idx = cards.findIndex(
        (c) =>
          c.cardKey === cutKey ||
          normalizeLookupKey(c.name) === cutKey ||
          normalizeLookupKey(c.name.split(' // ')[0]) === cutKey,
      );
      if (idx !== -1) {
        if (cards[idx].qty <= cutQty) {
          cards.splice(idx, 1);
        } else {
          cards[idx].qty -= cutQty;
        }
      }
    }

    // Add upgraded card
    const existing = cards.find((c) => c.cardKey === up.cardKey);
    if (existing) {
      existing.qty += up.qty;
    } else {
      const snap = scryfallMap[up.cardKey];
      cards.push({
        name: snap?.name ?? up.cardName,
        sourceName: up.cardName,
        cardKey: up.cardKey,
        oracleId: snap?.oracleId ?? up.oracleId,
        qty: up.qty,
        zone: 'main',
        typeLine: snap?.typeLine ?? up.typeLine,
        manaCost: snap?.manaCost ?? up.manaCost,
        cmc: snap?.cmc ?? 0,
        colors: snap?.colors ?? [],
        colorIdentity: snap?.colorIdentity ?? [],
        keywords: snap?.keywords ?? [],
        rarity: snap?.rarity ?? 'rare',
        roles: inferClientRoles(snap?.typeLine ?? up.typeLine, snap?.oracleText ?? '', snap?.keywords ?? []),
        setName: snap?.setName ?? '',
        setCode: snap?.setCode ?? '',
        imageNormal: snap?.imageNormal ?? up.imageNormal,
      });
    }
  }

  const totalMain = countDeckCards(cards);
  const curveObj: Record<string, number> = {};
  for (const pt of computeManaCurve(cards)) {
    if (pt.count > 0) curveObj[pt.bucket] = pt.count;
  }

  const remainingKeys = new Set<string>();
  if (deck.commander) {
    remainingKeys.add(normalizeLookupKey(deck.commander.name));
    remainingKeys.add(normalizeLookupKey(deck.commander.name.split(' // ')[0]));
  }
  for (const c of [...cards, ...deck.sideboard]) {
    if (c.qty > 0) {
      remainingKeys.add(normalizeLookupKey(c.name));
      remainingKeys.add(normalizeLookupKey(c.name.split(' // ')[0]));
    }
  }
  const liveScryfallBans = deck.validation.liveScryfallBans.filter((name) => {
    const k = normalizeLookupKey(name);
    return remainingKeys.has(k) || remainingKeys.has(normalizeLookupKey(name.split(' // ')[0]));
  });

  return {
    ...deck,
    cards,
    validation: {
      ...deck.validation,
      liveScryfallBans,
    },
    stats: {
      total_cards: totalMain + (deck.commander ? 1 : 0),
      main_deck_size: totalMain,
      unique_cards: cards.length + (deck.commander ? 1 : 0),
      sideboard_cards: countDeckCards(deck.sideboard),
      mana_curve: curveObj,
      average_cmc: computeAverageCmc(cards),
      roleCounts: computeRoleCounts(cards),
    },
  };
}

function inferClientRoles(typeLine: string, oracleText: string, keywords: string[]): string[] {
  const t = typeLine.toLowerCase();
  const o = oracleText.toLowerCase();
  const kw = keywords.map((k) => k.toLowerCase());
  const roles = new Set<string>();
  if (t.includes('land')) {
    roles.add('land');
    return Array.from(roles);
  }
  if (/add \{|search your library for a .*land|treasure/.test(o)) roles.add('ramp');
  if (/draw (a|two|three|four|x|\d+) card|draws? a card/.test(o)) roles.add('draw');
  if (/destroy all|exile all|each creature gets -/.test(o)) roles.add('board_wipe');
  if (/destroy target|exile target|deals? \d+ damage to target|sacrifices/.test(o)) roles.add('removal');
  if (/counter target/.test(o)) roles.add('counterspell');
  if (/search your library for/.test(o)) roles.add('tutor');
  if (/hexproof|indestructible|ward|phase out|prevent all damage/.test(o) || kw.includes('ward') || kw.includes('indestructible')) {
    roles.add('protection');
  }
  if (/create .* token/.test(o)) roles.add('tokens');
  if (/goad|must attack/.test(o) || kw.includes('goad')) roles.add('politics');
  if (/graveyard|encore|unearth/.test(o)) roles.add('graveyard');
  if (/lifelink|gain .* life/.test(o) || kw.includes('lifelink')) roles.add('lifegain');
  return Array.from(roles).sort();
}

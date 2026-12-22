import { describe, expect, it } from 'vitest';
import decksSeedRaw from '../data/decks.seed.json';
import scryfallSnapshotRaw from '../data/scryfall.snapshot.json';
import { PILOTING_GUIDES_BY_ID } from '../data/pilotingGuides.seed';
import {
  applyPendingUpgrades,
  computeAverageCmc,
  computeColorBalance,
  computeManaCurve,
  countDeckCards,
  hypergeometricAtLeast,
  normalizeLookupKey,
  sampleOpeningHand,
} from './deckInsights';
import type { DecksSeedPayload, ScryfallSnapshot } from '../schema/deckSchema';

const DECKS_SEED = decksSeedRaw as unknown as DecksSeedPayload;
const SCRYFALL = scryfallSnapshotRaw as unknown as ScryfallSnapshot;

describe('deckInsights & data grounding', () => {
  it('contains exactly 9 paper decks and excludes all 3 June MTGA decks', () => {
    expect(DECKS_SEED.deckCount).toBe(9);
    const ids = DECKS_SEED.decks.map((d) => d.id);
    for (const expected of [
      'alela',
      'avacyn',
      'kaalia',
      'kykar',
      'marchesa',
      'willowdusk',
      'xantcha',
      'rakdosmidrange',
      'araumi',
    ]) {
      expect(ids).toContain(expected);
    }
    for (const excluded of ['aclazotzcontrol', 'tchallabrawl', 'yawgmothbrawl']) {
      expect(ids).not.toContain(excluded);
    }
    expect(SCRYFALL.unresolved).toEqual([]);
  });

  it('computes exact hypergeometric probabilities without overflow', () => {
    // Classic 99-card EDH deck with 36 lands: P(>=3 lands in 9 cards) = 0.704423
    const p = hypergeometricAtLeast(99, 36, 9, 3);
    expect(p).toBeCloseTo(0.704423, 5);
    expect(hypergeometricAtLeast(60, 4, 7, 1)).toBeCloseTo(0.399499, 4);
    expect(hypergeometricAtLeast(60, 10, 5, 0)).toBe(1);
    expect(hypergeometricAtLeast(60, 2, 5, 3)).toBe(0);
  });

  it('computes mana curve, average CMC, and color balance accurately', () => {
    const alela = DECKS_SEED.decks.find((d) => d.id === 'alela')!;
    const curve = computeManaCurve(alela.cards);
    const totalNonLands = curve.reduce((s, p) => s + p.count, 0);
    expect(totalNonLands).toBeGreaterThan(55);
    expect(computeAverageCmc(alela.cards)).toBeGreaterThan(1.5);
    const balance = computeColorBalance(alela.cards, SCRYFALL.cards, alela.colorIdentity);
    const colors = balance.map((b) => b.color).sort();
    expect(colors).toEqual(['B', 'U', 'W']);
  });

  it('samples deterministic London mulligan opening hands', () => {
    const rakdos = DECKS_SEED.decks.find((d) => d.id === 'rakdosmidrange')!;
    let seed = 42;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const hand = sampleOpeningHand(rakdos.cards, 2, rng);
    expect(hand.hand).toHaveLength(7);
    expect(hand.bottomCount).toBe(2);
    expect(hand.nextDraws).toHaveLength(5);
  });

  it('previews pending print-list upgrades non-destructively (including 2x cuts on Rakdos)', () => {
    const kaalia = DECKS_SEED.decks.find((d) => d.id === 'kaalia')!;
    const origCount = countDeckCards(kaalia.cards);
    const upgraded = applyPendingUpgrades(kaalia, SCRYFALL.cards);
    expect(countDeckCards(upgraded.cards)).toBe(origCount);
    const names = new Set(upgraded.cards.map((c) => c.name));
    expect(names.has('Mana Crypt')).toBe(false);
    expect(names.has('Jeweled Lotus')).toBe(false);
    expect(names.has('Dockside Extortionist')).toBe(false);
    expect(names.has('Talisman of Indulgence')).toBe(true);
    expect(names.has('Arena of Glory')).toBe(true);
    expect(names.has('Cavern-Hoard Dragon')).toBe(true);
    // Original deck untouched
    expect(kaalia.cards.some((c) => c.name === 'Mana Crypt')).toBe(true);

    const rakdos = DECKS_SEED.decks.find((d) => d.id === 'rakdosmidrange')!;
    const rakdosUp = applyPendingUpgrades(rakdos, SCRYFALL.cards);
    expect(countDeckCards(rakdosUp.cards)).toBeLessThanOrEqual(60);
    expect(rakdosUp.cards.some((c) => c.name.includes('Unholy Annex'))).toBe(true);
  });

  it('every card referenced in every piloting guide exists verbatim in its deck', () => {
    for (const deck of DECKS_SEED.decks) {
      const guide = PILOTING_GUIDES_BY_ID[deck.id];
      expect(guide, `Missing guide for ${deck.id}`).toBeDefined();
      const valid = new Set<string>();
      if (deck.commander) {
        valid.add(normalizeLookupKey(deck.commander.name));
        valid.add(normalizeLookupKey(deck.commander.name.split(' // ')[0]));
      }
      for (const c of [...deck.cards, ...deck.sideboard]) {
        valid.add(normalizeLookupKey(c.name));
        valid.add(normalizeLookupKey(c.name.split(' // ')[0]));
      }
      const assertInDeck = (label: string, cardName: string) => {
        expect(
          valid.has(normalizeLookupKey(cardName)),
          `${deck.id} -> ${label} references unknown card "${cardName}"`,
        ).toBe(true);
      };
      for (const bc of guide.bestCards) assertInDeck('bestCards', bc.cardName);
      for (const m of guide.mechanics) {
        for (const kn of m.keyCards) assertInDeck(`mechanics:${m.name}`, kn);
      }
      for (const ak of guide.mulligan.autoKeepCards) assertInDeck('autoKeepCards', ak);
      for (const t of guide.tutors) {
        assertInDeck('tutorCard', t.tutorCard);
        for (const tgt of t.topTargets) assertInDeck(`tutorTarget:${t.tutorCard}`, tgt.cardName);
      }
    }
  });
});

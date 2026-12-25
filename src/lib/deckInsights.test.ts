import { describe, expect, it } from 'vitest';
import decksSeedRaw from '../data/decks.seed.json';
import scryfallSnapshotRaw from '../data/scryfall.snapshot.json';
import inventorySeedRaw from '../data/inventory.seed.json';
import cardGuidesSeedRaw from '../data/cardGuides.seed.json';
import { KEYWORD_GLOSSARY, getKeywordEntry } from '../data/keywordGlossary';
import { PILOTING_GUIDES_BY_ID } from '../data/pilotingGuides.seed';
import {
  applyPendingUpgrades,
  computeAverageCmc,
  computeColorBalance,
  computeManaCurve,
  countDeckCards,
  getDeckCoverCard,
  hypergeometricAtLeast,
  normalizeLookupKey,
  sampleOpeningHand,
} from './deckInsights';
import type {
  CardGuidesSeedPayload,
  DecksSeedPayload,
  InventorySeedPayload,
  ScryfallSnapshot,
} from '../schema/deckSchema';

const DECKS_SEED = decksSeedRaw as unknown as DecksSeedPayload;
const SCRYFALL = scryfallSnapshotRaw as unknown as ScryfallSnapshot;
const INVENTORY = inventorySeedRaw as unknown as InventorySeedPayload;
const CARD_GUIDES = cardGuidesSeedRaw as unknown as CardGuidesSeedPayload;
const BASIC_LANDS = new Set(['Plains', 'Island', 'Swamp', 'Mountain', 'Forest']);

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
    const sourceShareSum = balance.reduce((s, b) => s + b.sourceShare, 0);
    expect(sourceShareSum).toBeCloseTo(1, 5);
    const pipShareSum = balance.reduce((s, b) => s + b.pipShare, 0);
    expect(pipShareSum).toBeCloseTo(1, 5);
  });

  it('samples deterministic London mulligan opening hands with color coverage tracking', () => {
    const rakdos = DECKS_SEED.decks.find((d) => d.id === 'rakdosmidrange')!;
    let seed = 42;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const hand = sampleOpeningHand(rakdos.cards, 2, rng, {
      colorIdentity: rakdos.colorIdentity,
      scryfallMap: SCRYFALL.cards,
    });
    expect(hand.hand).toHaveLength(7);
    expect(hand.bottomCount).toBe(2);
    expect(hand.nextDraws).toHaveLength(5);
    for (const c of hand.producedColorsInHand) {
      expect(rakdos.colorIdentity).toContain(c);
    }
    expect(Array.isArray(hand.missingColors)).toBe(true);
  });

  it('resolves cover cards for commander and non-commander decks', () => {
    const kykar = DECKS_SEED.decks.find((d) => d.id === 'kykar')!;
    expect(getDeckCoverCard(kykar, SCRYFALL.cards)?.name).toBe("Kykar, Wind's Fury");
    const rakdos = DECKS_SEED.decks.find((d) => d.id === 'rakdosmidrange')!;
    expect(getDeckCoverCard(rakdos, SCRYFALL.cards)?.name).toBe('Sheoldred, the Apocalypse');
  });

  it('previews pending print-list upgrades non-destructively (including clearing Kaalia bans and 2x cuts on Rakdos)', () => {
    const kaalia = DECKS_SEED.decks.find((d) => d.id === 'kaalia')!;
    const origCount = countDeckCards(kaalia.cards);
    const upgraded = applyPendingUpgrades(kaalia, SCRYFALL.cards);
    expect(countDeckCards(upgraded.cards)).toBe(origCount);
    const names = new Set(upgraded.cards.map((c) => c.name));
    expect(names.has('Mana Crypt')).toBe(false);
    expect(names.has('Jeweled Lotus')).toBe(false);
    expect(names.has('Dockside Extortionist')).toBe(false);
    expect(upgraded.validation.liveScryfallBans).toEqual([]);
    expect(names.has('Talisman of Indulgence')).toBe(true);
    expect(names.has('Arena of Glory')).toBe(true);
    expect(names.has('Cavern-Hoard Dragon')).toBe(true);
    // Original deck untouched
    expect(kaalia.cards.some((c) => c.name === 'Mana Crypt')).toBe(true);
    expect(kaalia.validation.liveScryfallBans.length).toBe(3);

    const rakdos = DECKS_SEED.decks.find((d) => d.id === 'rakdosmidrange')!;
    const rakdosUp = applyPendingUpgrades(rakdos, SCRYFALL.cards);
    expect(countDeckCards(rakdosUp.cards)).toBeLessThanOrEqual(60);
    expect(rakdosUp.cards.some((c) => c.name.includes('Unholy Annex'))).toBe(true);

    // Keep Stormtide Leviathan in Kykar & guard Chaos Mutation wording
    const kykar = DECKS_SEED.decks.find((d) => d.id === 'kykar')!;
    const kykarUp = applyPendingUpgrades(kykar, SCRYFALL.cards);
    expect(kykarUp.cards.some((c) => c.name === 'Stormtide Leviathan')).toBe(true);
    expect(kykarUp.cards.some((c) => c.name === 'Hellkite Charger')).toBe(false);
    const chaosMut = kykar.pendingUpgrades.find((u) => u.cardName === 'Chaos Mutation')!;
    expect(chaosMut.reason.toLowerCase()).not.toContain('spins your spirits');
    expect(chaosMut.reason).toContain('one of your Spirits');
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

  it('locks down MTG rules accuracy, tutor completeness, and clean strategy copy across all 9 guides', () => {
    const allJson = JSON.stringify(PILOTING_GUIDES_BY_ID);
    const allLower = allJson.toLowerCase();
    for (const banned of [
      'placeholder',
      '.copy()',
      'legality first',
      'ponder is a sorcery',
      'brainstorm is an instant',
      'do not expect spirits',
      'it cannot find sanguine bond',
    ]) {
      expect(allLower).not.toContain(banned);
    }
    for (const badChar of ['\u2018', '\u2019', '\u201c', '\u201d', '\u2014', '\u2013']) {
      expect(allJson).not.toContain(badChar);
    }

    const tutorNames = (id: string) => PILOTING_GUIDES_BY_ID[id].tutors.map((t) => t.tutorCard);

    // Kykar rules & tutors
    const kykarText = JSON.stringify(PILOTING_GUIDES_BY_ID.kykar);
    expect(kykarText).toContain('{1}{U}{R}{W}');
    expect(kykarText).toContain('next draw step');
    expect(kykarText).toContain('already on the board to target');
    expect(kykarText).toContain('exile all your creatures including Kykar');
    expect(tutorNames('kykar')).toEqual(expect.arrayContaining(['Mystical Tutor', 'Gamble']));

    // Alela rules & tutors
    expect(tutorNames('alela')).toEqual(expect.arrayContaining(['Demonic Tutor', 'Mystical Tutor']));
    expect(JSON.stringify(PILOTING_GUIDES_BY_ID.alela)).toContain('when you cast');

    // Kaalia full non-land tutors
    expect(tutorNames('kaalia')).toEqual(
      expect.arrayContaining([
        'Demonic Tutor',
        'Vampiric Tutor',
        'Enlightened Tutor',
        'Burning-Rune Demon',
        'Rune-Scarred Demon',
        'Razaketh, the Foulblooded',
        'Varragoth, Bloodsky Sire',
      ]),
    );
    expect(JSON.stringify(PILOTING_GUIDES_BY_ID.kaalia)).toContain('no combat damage that combat');

    // Marchesa full 7 non-land tutors & rules precision
    expect(tutorNames('marchesa')).toEqual(
      expect.arrayContaining([
        'Demonic Tutor',
        'Diabolic Intent',
        'Mystical Tutor',
        'Muddle the Mixture',
        'Fabricate',
        'Trinket Mage',
        'Sidisi, Undead Vizier',
      ]),
    );
    expect(JSON.stringify(PILOTING_GUIDES_BY_ID.marchesa)).toContain('MV 2');

    // Willowdusk rules & Worldly Tutor legality
    expect(tutorNames('willowdusk')).toEqual(
      expect.arrayContaining(['Worldly Tutor', 'Rushed Rebirth']),
    );
    const wdWorldly = PILOTING_GUIDES_BY_ID.willowdusk.tutors.find(
      (t) => t.tutorCard === 'Worldly Tutor',
    )!;
    expect(wdWorldly.topTargets.some((t) => t.cardName === 'Sanguine Bond')).toBe(false);
    expect(JSON.stringify(PILOTING_GUIDES_BY_ID.willowdusk)).toContain('strictly lesser MV');

    // Xantcha, Rakdos, Araumi
    expect(tutorNames('xantcha')).toEqual(['Demonic Tutor']);
    expect(JSON.stringify(PILOTING_GUIDES_BY_ID.xantcha).toLowerCase()).not.toContain('overload');
    expect(PILOTING_GUIDES_BY_ID.rakdosmidrange.tutors).toEqual([]);
    expect(PILOTING_GUIDES_BY_ID.rakdosmidrange.tablePoliticsNote).toBeUndefined();
    expect(PILOTING_GUIDES_BY_ID.araumi.tutors).toEqual([]);
    expect(JSON.stringify(PILOTING_GUIDES_BY_ID.araumi)).toContain('{1}{U}{B}');
  });

  it('provides offline plain-English definitions and MTG Wiki explainer links for every deck keyword', () => {
    const uniqueKeywords = new Set<string>();
    for (const deck of DECKS_SEED.decks) {
      const pool = deck.commander
        ? [deck.commander, ...deck.cards, ...deck.sideboard]
        : [...deck.cards, ...deck.sideboard];
      for (const card of pool) {
        for (const kw of card.keywords) {
          uniqueKeywords.add(kw);
        }
      }
    }
    expect(uniqueKeywords.size).toBeGreaterThanOrEqual(70);
    for (const kw of uniqueKeywords) {
      expect(KEYWORD_GLOSSARY[kw], `Missing glossary entry for "${kw}"`).toBeDefined();
      const entry = getKeywordEntry(kw);
      expect(entry.summary.length).toBeGreaterThan(15);
      expect(entry.url.startsWith('https://mtg.wiki/page/')).toBe(true);
    }
  });

  it('ships clean, proxy-free, MTGA-free collection inventory reconciled with the 9 paper decks', () => {
    expect(INVENTORY.cards.length).toBeGreaterThan(600);
    expect(INVENTORY.stats.uniqueCards).toBe(INVENTORY.cards.length);
    const mtgaIds = new Set(['aclazotzcontrol', 'tchallabrawl', 'yawgmothbrawl']);
    const seenKeys = new Set<string>();
    for (const card of INVENTORY.cards) {
      expect(seenKeys.has(card.cardKey), `Duplicate inventory key: ${card.cardKey}`).toBe(false);
      seenKeys.add(card.cardKey);
      expect(card.ownedQty).toBe(card.inDecksQty + card.spareQty);
      expect(card.spareQty).toBeGreaterThanOrEqual(0);
      const rawObj = card as unknown as Record<string, unknown>;
      for (const forbidden of ['Order 1', 'Order 2 Part 1', 'Order 2 Part 2', 'Real Qty']) {
        expect(rawObj[forbidden]).toBeUndefined();
      }
      for (const asgn of card.assignedDecks) {
        expect(mtgaIds.has(asgn.deckId.toLowerCase())).toBe(false);
      }
    }
    const solRing = INVENTORY.cards.find((c) => c.cardKey === 'sol ring');
    expect(solRing).toBeDefined();
    expect(solRing!.assignedDecks.length).toBeGreaterThanOrEqual(5);
  });

  it('covers 100% of non-basic cards and special lands across all 9 decks in cardGuides.seed.json', () => {
    const rawGuides = JSON.stringify(CARD_GUIDES);
    for (const badChar of ['\u2018', '\u2019', '\u201c', '\u201d', '\u2014', '\u2013']) {
      expect(rawGuides).not.toContain(badChar);
    }
    let totalSpecialLands = 0;
    for (const deck of DECKS_SEED.decks) {
      const dg = CARD_GUIDES.decks[deck.id];
      expect(dg, `Missing card guide for ${deck.id}`).toBeDefined();
      expect(dg.manaBaseSummary.length).toBeGreaterThan(20);
      const pool = deck.commander
        ? [deck.commander, ...deck.cards, ...deck.sideboard]
        : [...deck.cards, ...deck.sideboard];
      const expected = new Map<string, (typeof pool)[number]>();
      for (const c of pool) {
        if (BASIC_LANDS.has(c.name)) continue;
        expected.set(normalizeLookupKey(c.name), c);
      }
      for (const [key, card] of expected.entries()) {
        const entry = dg.entries[key];
        expect(entry, `${deck.id}: missing card guide for "${card.name}"`).toBeDefined();
        expect(entry.purpose.length).toBeGreaterThan(15);
        if (card.typeLine.includes('Land') && card.zone !== 'sideboard') {
          expect(entry.category).toBe('special_land');
          expect((entry.playTip ?? '').length, `${deck.id}: missing playTip on land "${card.name}"`).toBeGreaterThan(15);
          totalSpecialLands += 1;
        }
      }
      for (const key of Object.keys(dg.entries)) {
        expect(expected.has(key), `${deck.id}: unknown card guide key "${key}"`).toBe(true);
      }
    }
    expect(totalSpecialLands).toBeGreaterThanOrEqual(200);
  });
});

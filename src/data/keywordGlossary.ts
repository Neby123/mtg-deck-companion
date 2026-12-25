/**
 * Offline plain-English keyword glossary & verified MTG Wiki rules links.
 * Covers all 71 unique keywords across the 9 physical decks plus a safe fallback.
 */

export interface KeywordGlossaryEntry {
  summary: string;
  url: string;
}

const WIKI_BASE = 'https://mtg.wiki/page/';

export const KEYWORD_GLOSSARY: Record<string, KeywordGlossaryEntry> = {
  Amass: {
    summary:
      'Put N +1/+1 counters on an Army you control; if you do not control one, create a 0/0 Army token first.',
    url: `${WIKI_BASE}Amass`,
  },
  Ascend: {
    summary:
      'Once you control 10 or more permanents, you gain the city\'s blessing for the rest of the game (even if you drop below 10).',
    url: `${WIKI_BASE}Ascend`,
  },
  'Basic landcycling': {
    summary:
      'Pay the cost and discard this card to tutor a basic land from your library to your hand, then shuffle.',
    url: `${WIKI_BASE}Cycling#Typecycling`,
  },
  Boast: {
    summary:
      'Activated ability you can only use once per turn, and only if this creature already attacked this turn.',
    url: `${WIKI_BASE}Boast`,
  },
  'Buy Information': {
    summary:
      'Flavor word on Black Market Connections: its modal choice lets you pay 2 life to draw a card.',
    url: `${WIKI_BASE}Ability_word`,
  },
  Channel: {
    summary:
      'Pay the cost and discard this card from your hand for a spell-like effect that cannot be hit by normal counterspells.',
    url: `${WIKI_BASE}Channel`,
  },
  Crew: {
    summary:
      'Tap any number of your creatures with total power N or more to turn this Vehicle into an artifact creature until end of turn.',
    url: `${WIKI_BASE}Crew`,
  },
  'Cumulative upkeep': {
    summary:
      'On your upkeep, add an age counter and pay the listed cost once per age counter, or sacrifice this permanent.',
    url: `${WIKI_BASE}Cumulative_upkeep`,
  },
  Cycling: {
    summary:
      'Pay the cycling cost and discard this card from your hand to draw a fresh card.',
    url: `${WIKI_BASE}Cycling`,
  },
  Daybound: {
    summary:
      'Starts the day/night cycle if inactive and transforms to its nightbound face whenever a player casts no spells on their turn.',
    url: `${WIKI_BASE}Daybound_and_Nightbound`,
  },
  Deathtouch: {
    summary:
      'Any nonzero amount of damage this deals to a creature is enough to destroy it.',
    url: `${WIKI_BASE}Deathtouch`,
  },
  Defender: {
    summary:
      'This creature cannot attack unless another effect says it can.',
    url: `${WIKI_BASE}Defender`,
  },
  Dethrone: {
    summary:
      'Whenever this creature attacks the player with the most life (or tied for most), put a +1/+1 counter on it.',
    url: `${WIKI_BASE}Dethrone`,
  },
  Devoid: {
    summary:
      'This card is colorless in every zone, even if it has colored mana symbols in its cost.',
    url: `${WIKI_BASE}Devoid`,
  },
  Double: {
    summary:
      'Multiply the stated damage, life, or counter amount by two.',
    url: `${WIKI_BASE}Double`,
  },
  'Double strike': {
    summary:
      'Deals both first-strike combat damage and regular combat damage each combat.',
    url: `${WIKI_BASE}Double_strike`,
  },
  Dredge: {
    summary:
      'Instead of drawing a card, if you have at least N cards in your library, you may mill N to return this from your graveyard to your hand.',
    url: `${WIKI_BASE}Dredge`,
  },
  Enchant: {
    summary:
      'Defines what kind of object or player an Aura can target as a spell and remain attached to.',
    url: `${WIKI_BASE}Enchant`,
  },
  Equip: {
    summary:
      'Activate at sorcery speed to attach this Equipment to a creature you control.',
    url: `${WIKI_BASE}Equip`,
  },
  Escape: {
    summary:
      'Cast this card from your graveyard by paying its escape cost and exiling the listed number of other cards from your graveyard.',
    url: `${WIKI_BASE}Escape`,
  },
  Evoke: {
    summary:
      'Cast this creature for a cheaper alternate cost; if you do, sacrifice it as soon as it enters the battlefield.',
    url: `${WIKI_BASE}Evoke`,
  },
  Exploit: {
    summary:
      'When this creature enters the battlefield, you may sacrifice a creature to unlock its bonus effect.',
    url: `${WIKI_BASE}Exploit`,
  },
  Extort: {
    summary:
      'Whenever you cast a spell, you may pay {W/B}. Each opponent loses 1 life and you gain the total life lost.',
    url: `${WIKI_BASE}Extort`,
  },
  Fight: {
    summary:
      'Two creatures each deal damage equal to their power to the other (not combat damage; does not trigger attack or block effects).',
    url: `${WIKI_BASE}Fight`,
  },
  'First strike': {
    summary:
      'Deals combat damage in the earlier damage step before creatures without first strike or double strike.',
    url: `${WIKI_BASE}First_strike`,
  },
  Flash: {
    summary:
      'You may cast this spell any time you could cast an instant.',
    url: `${WIKI_BASE}Flash`,
  },
  Flashback: {
    summary:
      'Cast this instant or sorcery from your graveyard for its flashback cost, then exile it when it leaves the stack.',
    url: `${WIKI_BASE}Flashback`,
  },
  Flying: {
    summary:
      'Can only be blocked by creatures with flying or reach.',
    url: `${WIKI_BASE}Flying`,
  },
  Food: {
    summary:
      'Artifact token you can pay {2}, tap, and sacrifice to gain 3 life.',
    url: `${WIKI_BASE}Food`,
  },
  Goad: {
    summary:
      'Until your next turn, the goaded creature must attack each combat if able, and must attack a player other than you if able.',
    url: `${WIKI_BASE}Goad`,
  },
  Haste: {
    summary:
      'Ignores summoning sickness so it can attack and use {T} abilities immediately.',
    url: `${WIKI_BASE}Haste`,
  },
  Hideaway: {
    summary:
      'Look at the top N cards of your library, exile one face down, and put the rest on the bottom; another ability tells you when to cast it free.',
    url: `${WIKI_BASE}Hideaway`,
  },
  'Hire a Mercenary': {
    summary:
      'Flavor word on Black Market Connections: its modal choice lets you pay 3 life to create a 3/2 colorless Shapeshifter token with changeling.',
    url: `${WIKI_BASE}Ability_word`,
  },
  Imprint: {
    summary:
      'Ability word marking a card that exiles another card so its other abilities can reference the exiled card.',
    url: `${WIKI_BASE}Imprint`,
  },
  Indestructible: {
    summary:
      'Cannot be destroyed by lethal damage or "destroy" effects (still dies to 0 toughness, sacrifice, exile, or -X/-X).',
    url: `${WIKI_BASE}Indestructible`,
  },
  Intimidate: {
    summary:
      'Can only be blocked by artifact creatures and creatures that share a color with it.',
    url: `${WIKI_BASE}Intimidate`,
  },
  Islandwalk: {
    summary:
      'Unblockable by a defending player who controls at least one Island.',
    url: `${WIKI_BASE}Landwalk`,
  },
  Landcycling: {
    summary:
      'Pay the cost and discard this card to search your library for a matching land card and put it into your hand, then shuffle.',
    url: `${WIKI_BASE}Cycling#Typecycling`,
  },
  Landfall: {
    summary:
      'Triggers whenever a land enters the battlefield under your control, including from fetch lands and ramp spells.',
    url: `${WIKI_BASE}Landfall`,
  },
  Landwalk: {
    summary:
      'Unblockable by a defending player who controls a land of the specified type.',
    url: `${WIKI_BASE}Landwalk`,
  },
  Lifelink: {
    summary:
      'Damage dealt by this permanent also causes its controller to gain that much life immediately.',
    url: `${WIKI_BASE}Lifelink`,
  },
  Menace: {
    summary:
      'Cannot be blocked except by two or more creatures.',
    url: `${WIKI_BASE}Menace`,
  },
  Mill: {
    summary:
      'Put the top N cards of a player\'s library directly into their graveyard.',
    url: `${WIKI_BASE}Mill`,
  },
  Miracle: {
    summary:
      'If this is the first card you draw on a turn, you may reveal it immediately and cast it for its reduced miracle cost.',
    url: `${WIKI_BASE}Miracle`,
  },
  Morbid: {
    summary:
      'Bonus effect that checks whether any creature died earlier in the same turn.',
    url: `${WIKI_BASE}Morbid`,
  },
  Morph: {
    summary:
      'Cast face down as a 2/2 colorless creature for {3}, then turn it face up later by paying its morph cost (does not use the stack).',
    url: `${WIKI_BASE}Morph`,
  },
  Myriad: {
    summary:
      'When this creature attacks, create a tapped and attacking token copy aimed at each other opponent; exile those tokens at end of combat.',
    url: `${WIKI_BASE}Myriad`,
  },
  Nightbound: {
    summary:
      'Back face of a daybound permanent; flips back to daybound if a player casts two or more spells on their own turn.',
    url: `${WIKI_BASE}Daybound_and_Nightbound`,
  },
  Overload: {
    summary:
      'Alternate cost that replaces every instance of the word "target" with "each," letting you sweep the whole board without targeting.',
    url: `${WIKI_BASE}Overload`,
  },
  Persist: {
    summary:
      'When this creature dies without a -1/-1 counter on it, return it to the battlefield with a -1/-1 counter.',
    url: `${WIKI_BASE}Persist`,
  },
  Reach: {
    summary:
      'Can block creatures with flying even though it does not have flying itself.',
    url: `${WIKI_BASE}Reach`,
  },
  Replicate: {
    summary:
      'When you cast this spell, you may pay its replicate cost any number of times to put that many copies onto the stack.',
    url: `${WIKI_BASE}Replicate`,
  },
  Retrace: {
    summary:
      'Cast this card from your graveyard by paying its mana cost plus discarding a land card.',
    url: `${WIKI_BASE}Retrace`,
  },
  Revolt: {
    summary:
      'Checks whether a permanent you controlled left the battlefield earlier this turn (fetches, Treasures, and sacrifices all count).',
    url: `${WIKI_BASE}Revolt`,
  },
  Scry: {
    summary:
      'Look at the top N cards of your library, then put any number on the bottom and the rest on top in any order.',
    url: `${WIKI_BASE}Scry`,
  },
  'Sell Contraband': {
    summary:
      'Flavor word on Black Market Connections: its modal choice lets you pay 1 life to create a Treasure token.',
    url: `${WIKI_BASE}Ability_word`,
  },
  Shadow: {
    summary:
      'Can only block or be blocked by other creatures with shadow.',
    url: `${WIKI_BASE}Shadow`,
  },
  Splice: {
    summary:
      'Reveal this card from your hand while casting a matching spell and pay the splice cost to copy its text onto that spell without losing the card.',
    url: `${WIKI_BASE}Splice`,
  },
  'Split second': {
    summary:
      'While this spell is on the stack, players cannot cast spells or activate non-mana abilities (special actions like morph and triggered abilities still work).',
    url: `${WIKI_BASE}Split_second`,
  },
  Surveil: {
    summary:
      'Look at the top N cards of your library, then put any number into your graveyard and the rest back on top in any order.',
    url: `${WIKI_BASE}Surveil`,
  },
  Suspend: {
    summary:
      'Exile this card with time counters; remove one each upkeep, and cast it for free with haste when the last counter comes off.',
    url: `${WIKI_BASE}Suspend`,
  },
  Swampwalk: {
    summary:
      'Unblockable by a defending player who controls at least one Swamp.',
    url: `${WIKI_BASE}Landwalk`,
  },
  Trample: {
    summary:
      'After assigning lethal damage to all blockers, any leftover combat damage carries through to the defending player or planeswalker.',
    url: `${WIKI_BASE}Trample`,
  },
  Transform: {
    summary:
      'Flip a double-faced permanent to its opposite face without leaving the battlefield.',
    url: `${WIKI_BASE}Transform`,
  },
  Transmute: {
    summary:
      'Sorcery speed: pay the cost and discard this card to tutor any card with the exact same mana value, reveal it, and put it in your hand.',
    url: `${WIKI_BASE}Transmute`,
  },
  Treasure: {
    summary:
      'Artifact token you can tap and sacrifice to add one mana of any color.',
    url: `${WIKI_BASE}Treasure`,
  },
  Typecycling: {
    summary:
      'Pay the cost and discard this card to tutor a card of the named type from your library to your hand, then shuffle.',
    url: `${WIKI_BASE}Cycling#Typecycling`,
  },
  Undaunted: {
    summary:
      'Costs {1} less to cast for each opponent you currently have in the game.',
    url: `${WIKI_BASE}Undaunted`,
  },
  Undying: {
    summary:
      'When this creature dies without a +1/+1 counter on it, return it to the battlefield with a +1/+1 counter.',
    url: `${WIKI_BASE}Undying`,
  },
  Vigilance: {
    summary:
      'Attacking with this creature does not cause it to tap, leaving it ready to block or use {T} abilities.',
    url: `${WIKI_BASE}Vigilance`,
  },
  Ward: {
    summary:
      'Whenever this permanent becomes the target of an opponent\'s spell or ability, counter it unless that player pays the ward cost.',
    url: `${WIKI_BASE}Ward`,
  },
};

export function getKeywordEntry(keyword: string): KeywordGlossaryEntry {
  const direct = KEYWORD_GLOSSARY[keyword];
  if (direct) return direct;
  const slug = encodeURIComponent(keyword.trim().replace(/\s+/g, '_'));
  return {
    summary: 'Tap Rules to read the official reminder text and rulings for this mechanic.',
    url: `${WIKI_BASE}${slug}`,
  };
}

const MECHANIC_GUIDE_RULES: { match: RegExp; label: string; url: string }[] = [
  { match: /\bshroud\b|\bhexproof\b/i, label: 'Hexproof & Shroud', url: `${WIKI_BASE}Hexproof` },
  { match: /\bprotection\b/i, label: 'Protection', url: `${WIKI_BASE}Protection` },
  { match: /\bphasing\b/i, label: 'Phasing', url: `${WIKI_BASE}Phasing` },
  { match: /\bmiracle\b/i, label: 'Miracle', url: `${WIKI_BASE}Miracle` },
  { match: /\brevolt\b/i, label: 'Revolt', url: `${WIKI_BASE}Revolt` },
  { match: /\bescape\b/i, label: 'Escape', url: `${WIKI_BASE}Escape` },
  { match: /\bhaste\b|\bsummoning sickness\b/i, label: 'Haste', url: `${WIKI_BASE}Haste` },
  { match: /\bdevotion\b/i, label: 'Devotion', url: `${WIKI_BASE}Devotion` },
  { match: /\bownership\b/i, label: 'Owner vs. Controller', url: `${WIKI_BASE}Owner` },
  { match: /\bcurse/i, label: 'Curse', url: `${WIKI_BASE}Curse` },
  { match: /\bdamage prevention\b|\bprevent/i, label: 'Damage prevention', url: `${WIKI_BASE}Prevent` },
  { match: /\bredirect/i, label: 'Damage', url: `${WIKI_BASE}Damage#Redirecting_damage` },
  { match: /\bencore\b/i, label: 'Encore', url: `${WIKI_BASE}Encore` },
  { match: /\bdethrone\b/i, label: 'Dethrone', url: `${WIKI_BASE}Dethrone` },
  { match: /\bpolymorph\b|\btransformations?\b/i, label: 'Polymorph', url: `${WIKI_BASE}Polymorph` },
  { match: /\bgoad\b/i, label: 'Goad', url: `${WIKI_BASE}Goad` },
  { match: /\bmonarch\b/i, label: 'Monarch', url: `${WIKI_BASE}Monarch` },
  { match: /\bindestructible\b/i, label: 'Indestructible', url: `${WIKI_BASE}Indestructible` },
  { match: /\blifelink\b/i, label: 'Lifelink', url: `${WIKI_BASE}Lifelink` },
  { match: /\bflashback\b/i, label: 'Flashback', url: `${WIKI_BASE}Flashback` },
  { match: /\bchannel\b/i, label: 'Channel', url: `${WIKI_BASE}Channel` },
  { match: /\bblood\b/i, label: 'Blood', url: `${WIKI_BASE}Blood` },
  { match: /\btreasure\b/i, label: 'Treasure', url: `${WIKI_BASE}Treasure` },
  { match: /\bfood\b/i, label: 'Food', url: `${WIKI_BASE}Food` },
  { match: /\bward\b/i, label: 'Ward', url: `${WIKI_BASE}Ward` },
  { match: /\bimpulse/i, label: 'Impulse draw', url: `${WIKI_BASE}Impulse_draw` },
  { match: /\bundying\b/i, label: 'Undying', url: `${WIKI_BASE}Undying` },
  { match: /\bpersist\b/i, label: 'Persist', url: `${WIKI_BASE}Persist` },
  { match: /\btransmute\b/i, label: 'Transmute', url: `${WIKI_BASE}Transmute` },
  { match: /\bself-mill|\bmill\b/i, label: 'Mill', url: `${WIKI_BASE}Mill` },
  { match: /\breanimate|\bgraveyard|\byard\b/i, label: 'Graveyard', url: `${WIKI_BASE}Graveyard` },
  { match: /\btheft|\bgain control|\bsteal/i, label: 'Control', url: `${WIKI_BASE}Control` },
  { match: /\bsacrifice|\bsac outlets?\b/i, label: 'Sacrifice', url: `${WIKI_BASE}Sacrifice` },
  { match: /\bcast trigger|\bwhen you cast/i, label: 'Cast triggers', url: `${WIKI_BASE}Cast` },
  { match: /\bgroup slug|\bslug timing\b/i, label: 'Group slug', url: `${WIKI_BASE}Group_slug` },
  { match: /\bdiscard/i, label: 'Discard', url: `${WIKI_BASE}Discard` },
  { match: /\btutor\b/i, label: 'Tutor', url: `${WIKI_BASE}Tutor` },
  { match: /\btrigger multipliers?\b/i, label: 'Triggered abilities', url: `${WIKI_BASE}Triggered_ability` },
  { match: /\battack trigger|\battack locks?|\battacking/i, label: 'Attacking', url: `${WIKI_BASE}Declare_attackers_step` },
  { match: /\bmana\b/i, label: 'Mana', url: `${WIKI_BASE}Mana` },
  { match: /\bdouble\b/i, label: 'Double', url: `${WIKI_BASE}Double` },
  { match: /\bpay(ing)? life|\blife loss|\blife-swing/i, label: 'Life', url: `${WIKI_BASE}Life` },
  { match: /\+1\/\+1|\bcounter/i, label: 'Counters', url: `${WIKI_BASE}Counter_(marker)` },
  { match: /\bflash\b/i, label: 'Flash', url: `${WIKI_BASE}Flash` },
  { match: /\bflying\b/i, label: 'Flying', url: `${WIKI_BASE}Flying` },
  { match: /\banthem\b/i, label: 'Anthem', url: `${WIKI_BASE}Anthem` },
  { match: /\bnoncreature/i, label: 'Noncreature', url: `${WIKI_BASE}Triggered_ability` },
];

export function getMechanicGuideLink(mechanicName: string): { label: string; url: string } | null {
  for (const rule of MECHANIC_GUIDE_RULES) {
    if (rule.match.test(mechanicName)) {
      return { label: rule.label, url: rule.url };
    }
  }
  return null;
}

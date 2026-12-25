export const SCHEMA_VERSION = 1;

export type FormatKey = 'commander' | 'pioneer' | 'pdh';
export type PaperStatus = 'owned' | 'print_list';

export interface ScryfallFace {
  name: string;
  manaCost: string;
  typeLine: string;
  oracleText: string;
  imageNormal: string;
  imageArtCrop: string;
}

export interface ScryfallCard {
  oracleId: string;
  scryfallId: string;
  name: string;
  manaCost: string;
  cmc: number;
  typeLine: string;
  oracleText: string;
  colors: string[];
  colorIdentity: string[];
  keywords: string[];
  producedMana: string[];
  setCode: string;
  setName: string;
  collectorNumber: string;
  rarity: string;
  legalities: Record<string, string>;
  imageNormal: string;
  imageArtCrop: string;
  edhrecRank: number | null;
  scryfallUri: string;
  faces: ScryfallFace[];
}

export interface ScryfallSnapshot {
  schemaVersion: number;
  generatedAt: string;
  source: string;
  cardCount: number;
  unresolved: string[];
  cards: Record<string, ScryfallCard>;
}

export interface DeckCard {
  name: string;
  sourceName: string;
  cardKey: string;
  oracleId: string;
  qty: number;
  zone: 'commander' | 'main' | 'sideboard';
  typeLine: string;
  manaCost: string;
  cmc: number;
  colors: string[];
  colorIdentity: string[];
  keywords: string[];
  rarity: string;
  roles: string[];
  setName: string;
  setCode: string;
  imageNormal: string;
}

export interface PendingUpgrade {
  action: string;
  qty: number;
  cardName: string;
  cardKey: string;
  oracleId: string;
  manaCost: string;
  typeLine: string;
  reason: string;
  suggestedCut: string;
  imageNormal: string;
}

export interface HousekeepingAlert {
  alertType: string;
  message: string;
}

export interface DeckStats {
  total_cards: number;
  main_deck_size: number;
  unique_cards: number;
  sideboard_cards: number;
  mana_curve: Record<string, number>;
  average_cmc: number;
  roleCounts: Record<string, number>;
}

export interface NormalizedDeck {
  id: string;
  sourceId: string;
  name: string;
  format: string;
  formatKey: FormatKey;
  paperStatus: PaperStatus;
  archetype: string;
  description: string;
  colorIdentity: string[];
  commander: DeckCard | null;
  cards: DeckCard[];
  sideboard: DeckCard[];
  stats: DeckStats;
  validation: {
    valid: boolean;
    errors: string[];
    warnings: string[];
    liveScryfallBans: string[];
  };
  pendingUpgrades: PendingUpgrade[];
  housekeepingAlerts: HousekeepingAlert[];
}

export interface DecksSeedPayload {
  schemaVersion: number;
  generatedAt: string;
  scryfallSource: string;
  excludedMtgaDecks: string[];
  deckCount: number;
  decks: NormalizedDeck[];
}

export interface DeckRatings {
  overall: number; // 1..10
  powerBracket: number; // 1..5 Commander bracket / competitiveness
  consistency: number; // 1..5
  interaction: number; // 1..5
  speed: number; // 1..5
  resilience: number; // 1..5
  complexity: number; // 1..5
}

export interface BestCardEntry {
  cardName: string;
  tier: 'MVP' | 'Engine' | 'Finisher' | 'Utility';
  why: string;
}

export interface MechanicReminder {
  name: string;
  reminder: string;
  gotcha?: string;
  keyCards: string[];
}

export interface MulliganGuide {
  idealLands: string;
  keepCriteria: string[];
  autoKeepCards: string[];
  mulliganWarnings: string[];
  firstThreeTurns: string;
}

export interface TutorTargetEntry {
  tutorCard: string;
  canFind: string;
  topTargets: {
    cardName: string;
    situation: string;
  }[];
}

export interface DeckPilotingGuide {
  deckId: string;
  summary: string;
  gamePlan: {
    early: string;
    mid: string;
    late: string;
  };
  winConditions: string[];
  ratings: DeckRatings;
  bestCards: BestCardEntry[];
  mechanics: MechanicReminder[];
  mulligan: MulliganGuide;
  tutors: TutorTargetEntry[];
  turnReminders: string[];
  tablePoliticsNote?: string;
}

/** Mutable user-owned layer stored in IndexedDB (never clobbered by deck re-imports). */
export interface UserPilotingMeta {
  deckId: string;
  ratingsOverride?: Partial<DeckRatings>;
  personalNotes: string;
  customBestCards: BestCardEntry[];
  customTurnReminders: string[];
  appliedUpgradeKeys: string[];
  previewUpgradesEnabled: boolean;
  revision: number | null;
  updatedAt: string;
}

export interface GameLogEntry {
  id: string;
  deckId: string;
  playedAt: string;
  result: 'win' | 'loss' | 'draw';
  opponents: number;
  turnCount?: number;
  mvpCard?: string;
  notes: string;
  deleted: boolean;
  revision: number | null;
  updatedAt: string;
}

export type SyncRecordType = 'piloting_meta' | 'game_log' | 'deck_upgrade_state';

export interface SyncOutboxOp {
  opId: string;
  recordKey: string;
  recordType: SyncRecordType;
  payload: Record<string, unknown>;
  deleted: boolean;
  baseRevision: number | null;
  createdAt: string;
  status: 'pending' | 'synced' | 'conflict';
  errorMessage?: string;
}

export interface BackupBundle {
  app: 'spellbook-pilot';
  schemaVersion: number;
  exportedAt: string;
  deviceId: string;
  pilotingMeta: UserPilotingMeta[];
  gameLogs: GameLogEntry[];
}

export interface InventoryDeckAssignment {
  deckId: string;
  deckName: string;
  qty: number;
  zone: 'commander' | 'main' | 'sideboard';
  paperStatus: PaperStatus;
}

export interface InventoryCard {
  name: string;
  cardKey: string;
  ownedQty: number;
  inDecksQty: number;
  spareQty: number;
  printListQty: number;
  manaCost: string;
  typeLine: string;
  colors: string[];
  rarity: string;
  setName: string;
  assignedDecks: InventoryDeckAssignment[];
}

export interface InventorySeedPayload {
  schemaVersion: number;
  generatedAt: string;
  stats: {
    uniqueCards: number;
    totalOwnedCopies: number;
    assignedCopies: number;
    spareCopies: number;
    printListOnlyCards: number;
  };
  cards: InventoryCard[];
}

export type CardGuideCategory =
  | 'commander'
  | 'special_land'
  | 'ramp_fixing'
  | 'draw_advantage'
  | 'tutor'
  | 'engine_synergy'
  | 'interaction_protection'
  | 'finisher_threat'
  | 'sideboard';

export interface CardGuideEntry {
  cardName: string;
  category: CardGuideCategory;
  purpose: string;
  playTip?: string;
}

export interface DeckCardGuide {
  deckId: string;
  manaBaseSummary: string;
  entries: Record<string, CardGuideEntry>;
}

export interface CardGuidesSeedPayload {
  schemaVersion: number;
  generatedAt: string;
  totalEntries: number;
  decks: Record<string, DeckCardGuide>;
}

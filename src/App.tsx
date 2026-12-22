import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Compass,
  Dices,
  Filter,
  Layers,
  List,
  ShieldCheck,
  Sparkles,
  Swords,
} from 'lucide-react';
import decksSeedRaw from './data/decks.seed.json';
import scryfallSnapshotRaw from './data/scryfall.snapshot.json';
import { PILOTING_GUIDES_BY_ID } from './data/pilotingGuides.seed';
import { BackupDialog } from './components/BackupDialog';
import { CardListTab } from './components/CardListTab';
import { CardModal } from './components/CardModal';
import { DeckOverviewTab } from './components/DeckOverviewTab';
import { HandSimulatorTab } from './components/HandSimulatorTab';
import { InsightsTab } from './components/InsightsTab';
import { ColorIdentityPips, ManaText } from './components/ManaPips';
import { MechanicsTab } from './components/MechanicsTab';
import { TrackerTab } from './components/TrackerTab';
import { TutorTab } from './components/TutorTab';
import { saveLocalMirrorSnapshot } from './db/backup';
import {
  checkSchemaCompatibility,
  db,
  defaultPilotingMeta,
  deleteGameLog,
  ensureStoragePersistence,
  getOrCreateDeviceId,
  saveGameLog,
  savePilotingMeta,
  type PersistenceStatus,
} from './db/database';
import { applyPendingUpgrades, normalizeLookupKey } from './lib/deckInsights';
import type {
  DecksSeedPayload,
  GameLogEntry,
  NormalizedDeck,
  ScryfallSnapshot,
  UserPilotingMeta,
} from './schema/deckSchema';
import { createSyncAdapter } from './sync/supabaseAdapter';

const DECKS_SEED = decksSeedRaw as unknown as DecksSeedPayload;
const SCRYFALL_SNAPSHOT = scryfallSnapshotRaw as unknown as ScryfallSnapshot;

type TabKey = 'overview' | 'mechanics' | 'hands' | 'tutors' | 'insights' | 'cards' | 'tracker';

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'overview', label: 'Play Guide', icon: Sparkles },
  { key: 'mechanics', label: 'Mechanics', icon: BookOpen },
  { key: 'hands', label: 'Hands', icon: Dices },
  { key: 'tutors', label: 'Tutors', icon: Compass },
  { key: 'insights', label: 'Insights', icon: BarChart3 },
  { key: 'cards', label: 'Cards', icon: List },
  { key: 'tracker', label: 'Tracker', icon: Swords },
];

export const App: React.FC = () => {
  const syncAdapter = useMemo(() => createSyncAdapter(), []);
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [paperFilter, setPaperFilter] = useState<'all' | 'owned' | 'print_list'>('all');
  const [libraryQuery, setLibraryQuery] = useState('');

  const [metaMap, setMetaMap] = useState<Record<string, UserPilotingMeta>>({});
  const [gameLogs, setGameLogs] = useState<GameLogEntry[]>([]);
  const [persistenceStatus, setPersistenceStatus] = useState<PersistenceStatus>('unsupported');
  const [schemaWarning, setSchemaWarning] = useState<string | null>(null);
  const [backupOpen, setBackupOpen] = useState(false);

  const [modalCardName, setModalCardName] = useState<string | null>(null);
  const [modalCardRoles, setModalCardRoles] = useState<string[]>([]);
  const [toastError, setToastError] = useState<string | null>(null);
  const metaSaveSeqRef = useRef<Record<string, number>>({});

  const loadLocalData = useCallback(async () => {
    const [allMeta, allLogs] = await Promise.all([
      db.pilotingMeta.toArray(),
      db.gameLogs.orderBy('playedAt').reverse().toArray(),
    ]);
    const nextMap: Record<string, UserPilotingMeta> = {};
    for (const m of allMeta) {
      nextMap[m.deckId] = m;
    }
    setMetaMap(nextMap);
    setGameLogs(allLogs);
  }, []);

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        await getOrCreateDeviceId();
        const compat = await checkSchemaCompatibility();
        if (!compat.ok && mounted) {
          setSchemaWarning(
            `Stored IndexedDB schema (v${compat.storedVersion}) is newer than this app (v${compat.appVersion}). Refresh to update.`,
          );
        }
        const status = await ensureStoragePersistence();
        if (mounted) setPersistenceStatus(status);
        await loadLocalData();
      } catch {
        if (mounted) setToastError('Local storage could not be initialized on this device.');
      }
    };
    void init();
    return () => {
      mounted = false;
    };
  }, [loadLocalData]);

  // Foreground sync check if Stage 2 adapter enabled
  useEffect(() => {
    if (syncAdapter.mode !== 'supabase') return;
    const onFocus = () => {
      if (document.visibilityState === 'hidden') return;
      void syncAdapter
        .syncNow()
        .then((res) => {
          if (res.pulled > 0) void loadLocalData();
        })
        .catch(() => {
          // Offline/transient error stays non-blocking; local data remains available
        });
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
    };
  }, [syncAdapter, loadLocalData]);

  const handleUpdateMeta = async (next: UserPilotingMeta) => {
    const seq = (metaSaveSeqRef.current[next.deckId] ?? 0) + 1;
    metaSaveSeqRef.current[next.deckId] = seq;
    setMetaMap((prev) => ({ ...prev, [next.deckId]: next }));
    try {
      const saved = await savePilotingMeta(next);
      // Only apply the resolved save if no newer local edit superseded it
      if (metaSaveSeqRef.current[next.deckId] === seq) {
        setMetaMap((prev) => ({ ...prev, [saved.deckId]: saved }));
      }
      setToastError(null);
      void saveLocalMirrorSnapshot().catch(() => {});
    } catch {
      setToastError('Could not save your changes locally. Check browser storage.');
    }
  };

  const handleSaveLog = async (entry: {
    deckId: string;
    playedAt: string;
    result: 'win' | 'loss' | 'draw';
    opponents: number;
    turnCount?: number;
    mvpCard?: string;
    notes: string;
  }) => {
    try {
      await saveGameLog(entry);
      await loadLocalData();
      setToastError(null);
      void saveLocalMirrorSnapshot().catch(() => {});
    } catch {
      setToastError('Could not save match log locally.');
    }
  };

  const handleDeleteLog = async (id: string) => {
    try {
      await deleteGameLog(id);
      await loadLocalData();
      setToastError(null);
      void saveLocalMirrorSnapshot().catch(() => {});
    } catch {
      setToastError('Could not delete match log.');
    }
  };

  const openCard = (cardName: string, roles: string[] = []) => {
    setModalCardName(cardName);
    setModalCardRoles(roles);
  };

  const modalCardData = useMemo(() => {
    if (!modalCardName) return null;
    const key = normalizeLookupKey(modalCardName);
    return (
      SCRYFALL_SNAPSHOT.cards[key] ??
      SCRYFALL_SNAPSHOT.cards[normalizeLookupKey(modalCardName.split(' // ')[0])] ??
      null
    );
  }, [modalCardName]);

  const filteredDecks = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase();
    return DECKS_SEED.decks.filter((dk) => {
      if (paperFilter !== 'all' && dk.paperStatus !== paperFilter) return false;
      if (!q) return true;
      return (
        dk.name.toLowerCase().includes(q) ||
        dk.archetype.toLowerCase().includes(q) ||
        dk.format.toLowerCase().includes(q)
      );
    });
  }, [paperFilter, libraryQuery]);

  const rawSelectedDeck: NormalizedDeck | null = useMemo(
    () => DECKS_SEED.decks.find((d) => d.id === selectedDeckId) ?? null,
    [selectedDeckId],
  );

  const selectedMeta: UserPilotingMeta | null = useMemo(
    () => (rawSelectedDeck ? metaMap[rawSelectedDeck.id] ?? defaultPilotingMeta(rawSelectedDeck.id) : null),
    [rawSelectedDeck, metaMap],
  );

  const activeDeck: NormalizedDeck | null = useMemo(() => {
    if (!rawSelectedDeck || !selectedMeta) return null;
    if (selectedMeta.previewUpgradesEnabled) {
      return applyPendingUpgrades(rawSelectedDeck, SCRYFALL_SNAPSHOT.cards);
    }
    if (selectedMeta.appliedUpgradeKeys.length > 0) {
      return applyPendingUpgrades(
        rawSelectedDeck,
        SCRYFALL_SNAPSHOT.cards,
        new Set(selectedMeta.appliedUpgradeKeys),
      );
    }
    return rawSelectedDeck;
  }, [rawSelectedDeck, selectedMeta]);

  const selectedGuide = rawSelectedDeck ? PILOTING_GUIDES_BY_ID[rawSelectedDeck.id] : null;

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Sticky App Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-obsidian/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {selectedDeckId ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedDeckId(null);
                  setActiveTab('overview');
                }}
                className="rounded-lg border border-slate-700 bg-panel p-2 text-slate-200 hover:border-gold-500/50"
                aria-label="Back to deck library"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" className="h-8 w-8 rounded-lg" />
            )}
            <div className="min-w-0">
              <h1 className="truncate font-display text-lg font-semibold leading-tight text-gold-400">
                {rawSelectedDeck ? rawSelectedDeck.name : 'Spellbook Pilot'}
              </h1>
              <p className="truncate text-[11px] text-slate-400">
                {rawSelectedDeck
                  ? `${rawSelectedDeck.format}, ${rawSelectedDeck.archetype}`
                  : `${DECKS_SEED.deckCount} paper decks, offline ready`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBackupOpen(true)}
            aria-label="Backup & Sync"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-panel px-3 py-2 text-xs font-medium text-slate-200 hover:border-gold-500/50 hover:text-gold-400"
          >
            <Archive className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Backup & Sync</span>
          </button>
        </div>
      </header>

      {schemaWarning && (
        <div className="mx-auto mt-3 max-w-5xl px-4">
          <div className="rounded-xl border border-amber-500/40 bg-amber-950/35 px-4 py-2.5 text-xs text-amber-200">
            {schemaWarning}
          </div>
        </div>
      )}

      {toastError && (
        <div className="mx-auto mt-3 max-w-5xl px-4" role="alert">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-2 text-xs text-rose-200">
            <span>{toastError}</span>
            <button type="button" onClick={() => setToastError(null)} className="underline">
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-4 pb-10">
        {!rawSelectedDeck || !activeDeck || !selectedMeta || !selectedGuide ? (
          <div className="space-y-4">
            {/* Filter Controls */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-1.5 text-xs">
                <Filter className="mr-0.5 h-3.5 w-3.5 text-slate-400" />
                {([
                  ['all', `All Paper (${DECKS_SEED.deckCount})`],
                  ['owned', 'Owned (8)'],
                  ['print_list', 'Print List (1)'],
                ] as const).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setPaperFilter(val)}
                    className={`rounded-lg border px-2.5 py-1.5 ${
                      paperFilter === val
                        ? 'border-gold-500/50 bg-gold-500/15 font-semibold text-gold-400'
                        : 'border-slate-800 bg-slatecard text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                aria-label="Filter decks or archetypes"
                value={libraryQuery}
                onChange={(e) => setLibraryQuery(e.target.value)}
                placeholder="Filter decks or archetypes..."
                className="w-full rounded-lg border border-slate-700 bg-slatecard px-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-gold-500 focus:outline-none sm:w-64"
              />
            </div>

            {/* Deck Library Grid */}
            <div className="deck-card-grid">
              <div className="deck-grid-cols grid grid-cols-1 gap-3">
                {filteredDecks.map((dk) => {
                  const guide = PILOTING_GUIDES_BY_ID[dk.id];
                  const m = metaMap[dk.id];
                  const overall = m?.ratingsOverride?.overall ?? guide?.ratings.overall ?? 7;
                  const dkLogs = gameLogs.filter((l) => !l.deleted && l.deckId === dk.id);
                  const wins = dkLogs.filter((l) => l.result === 'win').length;
                  return (
                    <button
                      key={dk.id}
                      type="button"
                      onClick={() => setSelectedDeckId(dk.id)}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slatecard p-4 text-left transition hover:border-gold-500/55 hover:bg-panel/80"
                    >
                      <div>
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <ColorIdentityPips colors={dk.colorIdentity} size="sm" />
                          <div className="flex items-center gap-1.5">
                            {dk.paperStatus === 'print_list' && (
                              <span className="whitespace-nowrap rounded border border-sky-500/40 bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-medium text-sky-300">
                                Print list
                              </span>
                            )}
                            <span className="rounded border border-gold-500/40 bg-gold-500/10 px-2 py-0.5 font-mono text-xs font-bold text-gold-400">
                              {overall}/10
                            </span>
                          </div>
                        </div>

                        <h2 className="font-display text-lg font-semibold text-slate-100 group-hover:text-gold-400">
                          {dk.name}
                        </h2>
                        <div className="mt-0.5 text-xs text-slate-400">
                          {dk.format}, {dk.archetype}
                        </div>
                        {guide && (
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                            <ManaText text={guide.summary} />
                          </p>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1 whitespace-nowrap">
                          <Layers className="h-3.5 w-3.5 text-slate-500" />
                          {dk.stats.total_cards} cards
                          {dk.stats.sideboard_cards > 0 ? ` (+${dk.stats.sideboard_cards} SB)` : ''}
                          {`, avg mana ${dk.stats.average_cmc.toFixed(2)}`}
                        </span>
                        {dk.validation.liveScryfallBans.length > 0 ? (
                          <span className="whitespace-nowrap font-semibold text-rose-300">
                            {dk.validation.liveScryfallBans.length} banned alerts
                          </span>
                        ) : dkLogs.length > 0 ? (
                          <span className="whitespace-nowrap text-emerald-300 tabular-nums">
                            <span className="font-mono">{wins}-{dkLogs.length - wins}</span> record
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap text-emerald-400/90">
                            <ShieldCheck className="h-3.5 w-3.5" /> Ready
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Deck Tabs */}
            <nav
              aria-label="Deck sections"
              className="flex gap-1.5 overflow-x-auto pb-1"
            >
              {TABS.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    activeTab === key
                      ? 'border-gold-500/60 bg-gold-500/15 text-gold-400'
                      : 'border-slate-800 bg-slatecard text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </nav>

            {selectedMeta.previewUpgradesEnabled && (
              <div className="rounded-lg border border-emerald-500/35 bg-emerald-950/25 px-3 py-2 text-xs text-emerald-200">
                Previewing <strong>all {rawSelectedDeck.pendingUpgrades.length} pending print-list buffs</strong> applied onto this decklist (non-destructive).
              </div>
            )}

            {activeTab === 'overview' && (
              <DeckOverviewTab
                deck={rawSelectedDeck}
                guide={selectedGuide}
                meta={selectedMeta}
                onUpdateMeta={handleUpdateMeta}
                onOpenCard={(name) => openCard(name)}
              />
            )}
            {activeTab === 'mechanics' && (
              <MechanicsTab
                deck={activeDeck}
                guide={selectedGuide}
                onOpenCard={(name) => openCard(name)}
              />
            )}
            {activeTab === 'hands' && (
              <HandSimulatorTab
                deck={activeDeck}
                guide={selectedGuide}
                onOpenCard={(name) => openCard(name)}
              />
            )}
            {activeTab === 'tutors' && (
              <TutorTab
                deck={activeDeck}
                guide={selectedGuide}
                onOpenCard={(name) => openCard(name)}
              />
            )}
            {activeTab === 'insights' && (
              <InsightsTab deck={activeDeck} scryfallMap={SCRYFALL_SNAPSHOT.cards} />
            )}
            {activeTab === 'cards' && (
              <CardListTab deck={activeDeck} onOpenCard={openCard} />
            )}
            {activeTab === 'tracker' && (
              <TrackerTab
                deck={activeDeck}
                guide={selectedGuide}
                gameLogs={gameLogs}
                onSaveLog={handleSaveLog}
                onDeleteLog={handleDeleteLog}
              />
            )}
          </div>
        )}
      </main>

      <CardModal
        cardName={modalCardName}
        cardData={modalCardData}
        roles={modalCardRoles}
        onClose={() => setModalCardName(null)}
      />

      <BackupDialog
        open={backupOpen}
        persistenceStatus={persistenceStatus}
        scryfallGeneratedAt={SCRYFALL_SNAPSHOT.generatedAt}
        syncAdapter={syncAdapter}
        onDataRestored={loadLocalData}
        onClose={() => setBackupOpen(false)}
      />
    </div>
  );
};
export default App;

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { History, Minus, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import type { DeckPilotingGuide, GameLogEntry, NormalizedDeck } from '../schema/deckSchema';
import { ManaText } from './ManaPips';

const LIVE_STATE_STORAGE_KEY = 'spellbook-pilot:live-game:v1';

interface LiveGameState {
  life: number;
  turn: number;
  cmdTaxCount: number;
  poison: number;
  cmdDamage: [number, number, number];
  checkedReminders: Record<number, boolean>;
}

function defaultLiveState(startingLife: number): LiveGameState {
  return {
    life: startingLife,
    turn: 1,
    cmdTaxCount: 0,
    poison: 0,
    cmdDamage: [0, 0, 0],
    checkedReminders: {},
  };
}

function readAllLiveStates(): Record<string, LiveGameState> {
  try {
    const raw = localStorage.getItem(LIVE_STATE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, LiveGameState>) : {};
  } catch {
    return {};
  }
}

function loadLiveState(deckId: string, startingLife: number): LiveGameState {
  const saved = readAllLiveStates()[deckId];
  if (!saved || typeof saved !== 'object') return defaultLiveState(startingLife);
  const cmdArr = Array.isArray(saved.cmdDamage) && saved.cmdDamage.length === 3
    ? ([
        Math.max(0, Math.min(40, Number(saved.cmdDamage[0]) || 0)),
        Math.max(0, Math.min(40, Number(saved.cmdDamage[1]) || 0)),
        Math.max(0, Math.min(40, Number(saved.cmdDamage[2]) || 0)),
      ] as [number, number, number])
    : ([0, 0, 0] as [number, number, number]);
  return {
    life: typeof saved.life === 'number' && Number.isFinite(saved.life) ? saved.life : startingLife,
    turn: typeof saved.turn === 'number' && Number.isFinite(saved.turn) ? Math.max(1, saved.turn) : 1,
    cmdTaxCount:
      typeof saved.cmdTaxCount === 'number' && Number.isFinite(saved.cmdTaxCount)
        ? Math.max(0, saved.cmdTaxCount)
        : 0,
    poison:
      typeof saved.poison === 'number' && Number.isFinite(saved.poison)
        ? Math.max(0, Math.min(20, saved.poison))
        : 0,
    cmdDamage: cmdArr,
    checkedReminders:
      saved.checkedReminders && typeof saved.checkedReminders === 'object' ? saved.checkedReminders : {},
  };
}

function saveLiveState(deckId: string, state: LiveGameState): void {
  try {
    const all = readAllLiveStates();
    all[deckId] = state;
    localStorage.setItem(LIVE_STATE_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Graceful no-op when storage is unavailable
  }
}

interface TrackerTabProps {
  deck: NormalizedDeck;
  guide: DeckPilotingGuide;
  gameLogs: GameLogEntry[];
  onSaveLog: (entry: {
    deckId: string;
    playedAt: string;
    result: 'win' | 'loss' | 'draw';
    opponents: number;
    turnCount?: number;
    mvpCard?: string;
    notes: string;
  }) => Promise<void>;
  onDeleteLog: (id: string) => Promise<void>;
}

export const TrackerTab: React.FC<TrackerTabProps> = ({
  deck,
  guide,
  gameLogs,
  onSaveLog,
  onDeleteLog,
}) => {
  const startingLife = deck.formatKey === 'pioneer' ? 20 : 40;
  const [live, setLive] = useState<LiveGameState>(() => loadLiveState(deck.id, startingLife));
  const [lifeDelta, setLifeDelta] = useState<number>(0);
  const deltaTimerRef = useRef<number | null>(null);
  const loadedDeckIdRef = useRef<string>(deck.id);

  const [result, setResult] = useState<'win' | 'loss' | 'draw'>('win');
  const [opponents, setOpponents] = useState(deck.formatKey === 'pioneer' ? 1 : 3);
  const [mvpCard, setMvpCard] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  // Sync live state when switching decks
  useEffect(() => {
    if (loadedDeckIdRef.current !== deck.id) {
      loadedDeckIdRef.current = deck.id;
      setLive(loadLiveState(deck.id, startingLife));
      setOpponents(deck.formatKey === 'pioneer' ? 1 : 3);
      setLifeDelta(0);
      if (deltaTimerRef.current !== null) {
        window.clearTimeout(deltaTimerRef.current);
        deltaTimerRef.current = null;
      }
    }
  }, [deck.id, deck.formatKey, startingLife]);

  // Persist live state on every change
  useEffect(() => {
    if (loadedDeckIdRef.current === deck.id) {
      saveLiveState(deck.id, live);
    }
  }, [deck.id, live]);

  useEffect(() => {
    return () => {
      if (deltaTimerRef.current !== null) {
        window.clearTimeout(deltaTimerRef.current);
      }
    };
  }, []);

  const mvpSuggestions = useMemo(() => {
    const names = new Set<string>();
    if (deck.commander) names.add(deck.commander.name);
    for (const c of deck.cards) names.add(c.name);
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [deck.commander, deck.cards]);

  const visibleLogs = gameLogs.filter((l) => !l.deleted && l.deckId === deck.id);
  const wins = visibleLogs.filter((l) => l.result === 'win').length;
  const winRate = visibleLogs.length > 0 ? Math.round((wins / visibleLogs.length) * 100) : null;

  const adjustLife = (delta: number) => {
    setLive((prev) => ({ ...prev, life: prev.life + delta }));
    setLifeDelta((prev) => prev + delta);
    if (deltaTimerRef.current !== null) {
      window.clearTimeout(deltaTimerRef.current);
    }
    deltaTimerRef.current = window.setTimeout(() => {
      setLifeDelta(0);
      deltaTimerRef.current = null;
    }, 3000);
  };

  const adjustCmd = (seat: 0 | 1 | 2, delta: number) => {
    setLive((prev) => {
      const copy: [number, number, number] = [...prev.cmdDamage];
      copy[seat] = Math.max(0, Math.min(40, copy[seat] + delta));
      return { ...prev, cmdDamage: copy };
    });
  };

  const resetGame = () => {
    setLive(defaultLiveState(startingLife));
    setLifeDelta(0);
    if (deltaTimerRef.current !== null) {
      window.clearTimeout(deltaTimerRef.current);
      deltaTimerRef.current = null;
    }
  };

  const handleRecordGame = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveLog({
        deckId: deck.id,
        playedAt: new Date().toISOString(),
        result,
        opponents: Math.max(1, Math.min(6, opponents)),
        turnCount: live.turn,
        mvpCard: mvpCard.trim() || undefined,
        notes: notes.trim(),
      });
      setMvpCard('');
      setNotes('');
    } finally {
      setSaving(false);
    }
  };

  const datalistId = `mvp-cards-${deck.id}`;

  return (
    <div className="space-y-4">
      {/* Live Counter */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gold-400">Live Game Counter</h3>
            <p className="text-[11px] text-slate-400">Saved automatically across tab switches and reloads.</p>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-panel px-2.5 py-1 text-xs text-slate-300 hover:border-gold-500/40"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="relative flex flex-col items-center justify-center rounded-xl border border-gold-500/30 bg-obsidian/70 p-4">
            <div className="text-xs text-slate-400">Life total</div>
            <div className="my-1 flex items-center gap-2">
              <div className="font-mono text-5xl font-bold text-gold-400 tabular-nums">{live.life}</div>
              {lifeDelta !== 0 && (
                <span
                  aria-live="polite"
                  className={`rounded-md border px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${
                    lifeDelta > 0
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                  }`}
                >
                  {lifeDelta > 0 ? `+${lifeDelta}` : lifeDelta}
                </span>
              )}
            </div>
            <div className="mt-2 flex items-center gap-2">
              {[-5, -1, 1, 5].map((delta) => (
                <button
                  key={delta}
                  type="button"
                  onClick={() => adjustLife(delta)}
                  className="rounded-lg border border-slate-700 bg-panel px-3 py-1.5 font-mono text-sm font-semibold text-slate-100 hover:border-gold-500/50 active:scale-95"
                >
                  {delta > 0 ? `+${delta}` : delta}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian/70 px-3 py-2.5">
                <span className="text-xs text-slate-300">Turn</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLive((prev) => ({ ...prev, turn: Math.max(1, prev.turn - 1) }))}
                    className="rounded-md border border-slate-700 bg-panel p-1 text-slate-200"
                    aria-label="Previous turn"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center font-mono text-lg font-bold text-white tabular-nums">
                    {live.turn}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLive((prev) => ({ ...prev, turn: prev.turn + 1 }))}
                    className="rounded-md border border-slate-700 bg-panel p-1 text-slate-200"
                    aria-label="Next turn"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian/70 px-3 py-2.5">
                <span className="text-xs text-slate-300">Poison</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLive((prev) => ({ ...prev, poison: Math.max(0, prev.poison - 1) }))}
                    className="rounded-md border border-slate-700 bg-panel p-1 text-slate-200"
                    aria-label="Decrease poison counters"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span
                    className={`min-w-[2.2rem] text-center font-mono text-sm font-bold tabular-nums ${
                      live.poison >= 10 ? 'text-rose-400' : 'text-slate-100'
                    }`}
                  >
                    {live.poison}/10
                  </span>
                  <button
                    type="button"
                    onClick={() => setLive((prev) => ({ ...prev, poison: Math.min(20, prev.poison + 1) }))}
                    className="rounded-md border border-slate-700 bg-panel p-1 text-slate-200"
                    aria-label="Increase poison counters"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {deck.formatKey !== 'pioneer' && (
              <>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian/70 px-3.5 py-2.5">
                  <span className="text-xs text-slate-300">
                    Commander casts{' '}
                    <span className="font-mono text-gold-400">(+{live.cmdTaxCount * 2} tax)</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setLive((prev) => ({ ...prev, cmdTaxCount: Math.max(0, prev.cmdTaxCount - 1) }))
                      }
                      className="rounded-md border border-slate-700 bg-panel p-1 text-slate-200"
                      aria-label="Decrease commander casts"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center font-mono text-lg font-bold text-white tabular-nums">
                      {live.cmdTaxCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLive((prev) => ({ ...prev, cmdTaxCount: prev.cmdTaxCount + 1 }))}
                      className="rounded-md border border-slate-700 bg-panel p-1 text-slate-200"
                      aria-label="Increase commander casts"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-obsidian/70 p-3">
                  <div className="mb-2 text-xs text-slate-400">Commander damage taken</div>
                  <div className="grid grid-cols-3 gap-2">
                    {([0, 1, 2] as const).map((seat) => (
                      <div key={seat} className="rounded-lg border border-slate-800 bg-slatecard p-2 text-center">
                        <div className="text-[10px] text-slate-400">Opp {seat + 1}</div>
                        <div
                          className={`font-mono text-lg font-bold tabular-nums ${
                            live.cmdDamage[seat] >= 21 ? 'text-rose-400' : 'text-slate-100'
                          }`}
                        >
                          {live.cmdDamage[seat]}
                        </div>
                        <div className="mt-1 flex justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => adjustCmd(seat, -1)}
                            className="rounded bg-panel px-1.5 py-0.5 text-xs text-slate-300"
                            aria-label={`Decrease opponent ${seat + 1} commander damage`}
                          >
                            -
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustCmd(seat, 1)}
                            className="rounded bg-panel px-1.5 py-0.5 text-xs text-slate-300"
                            aria-label={`Increase opponent ${seat + 1} commander damage`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Turn Reminder Checklist */}
        <div className="mt-3 rounded-lg border border-slate-800 bg-obsidian/50 p-3">
          <div className="mb-2 text-xs font-semibold text-slate-300">Turn checklist</div>
          <div className="space-y-1.5">
            {guide.turnReminders.map((rem, idx) => (
              <label key={idx} className="flex cursor-pointer items-start gap-2 text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={Boolean(live.checkedReminders[idx])}
                  onChange={(e) =>
                    setLive((prev) => ({
                      ...prev,
                      checkedReminders: { ...prev.checkedReminders, [idx]: e.target.checked },
                    }))
                  }
                  className="mt-0.5 h-3.5 w-3.5 rounded accent-gold-500"
                />
                <span className={live.checkedReminders[idx] ? 'line-through opacity-55' : ''}>
                  <ManaText text={rem} />
                </span>
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Log Game Result */}
      <form onSubmit={handleRecordGame} className="rounded-xl border border-slate-800 bg-slatecard p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-gold-400">Log Match Result</h4>
          {winRate !== null && (
            <span className="font-mono text-xs text-emerald-300">
              {wins}-{visibleLogs.length - wins} ({winRate}% WR)
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
          <label className="block">
            <span className="text-slate-400">Result</span>
            <select
              value={result}
              onChange={(e) => setResult(e.target.value as 'win' | 'loss' | 'draw')}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-obsidian px-2.5 py-2 text-sm text-white"
            >
              <option value="win">Win</option>
              <option value="loss">Loss</option>
              <option value="draw">Draw</option>
            </select>
          </label>
          <label className="block">
            <span className="text-slate-400">Opponents</span>
            <input
              type="number"
              min={1}
              max={6}
              value={opponents}
              onChange={(e) => {
                const raw = parseInt(e.target.value, 10);
                setOpponents(Number.isFinite(raw) ? Math.max(1, Math.min(6, raw)) : 1);
              }}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-obsidian px-2.5 py-2 font-mono text-sm text-white"
            />
          </label>
          <label className="col-span-2 block sm:col-span-1">
            <span className="text-slate-400">MVP Card</span>
            <input
              type="text"
              list={datalistId}
              value={mvpCard}
              onChange={(e) => setMvpCard(e.target.value)}
              placeholder="e.g. Teferi's Protection"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-obsidian px-2.5 py-2 text-sm text-white placeholder:text-slate-500"
            />
            <datalist id={datalistId}>
              {mvpSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </label>
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="How did the game end? Any card that underperformed or popped off?"
          className="field-auto w-full rounded-lg border border-slate-700 bg-obsidian px-3 py-2 text-sm text-white placeholder:text-slate-500"
        />

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/50 bg-gold-500/20 px-4 py-2 text-xs font-semibold text-gold-400 hover:bg-gold-500/30 disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? 'Saving...' : 'Save Game Log'}
        </button>
      </form>

      {/* History */}
      <section className="rounded-xl border border-slate-800 bg-slatecard p-4">
        <h4 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-gold-400">
          <History className="h-4 w-4" />
          Match History ({visibleLogs.length})
        </h4>
        {visibleLogs.length === 0 ? (
          <p className="text-xs text-slate-400">No games logged yet for this deck.</p>
        ) : (
          <div className="space-y-2">
            {visibleLogs.map((log) => (
              <div key={log.id} className="flex items-start justify-between gap-3 rounded-lg border border-slate-800 bg-obsidian/60 p-3 text-xs">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-xs font-semibold capitalize ${
                        log.result === 'win'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : log.result === 'loss'
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {log.result}
                    </span>
                    <span className="text-slate-400">
                      {new Date(log.playedAt).toLocaleDateString()}, vs {log.opponents} opp
                      {log.turnCount ? `, T${log.turnCount}` : ''}
                    </span>
                    {log.mvpCard && <span className="text-gold-400">MVP: {log.mvpCard}</span>}
                  </div>
                  {log.notes && <p className="mt-1 text-slate-300">{log.notes}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteLog(log.id)}
                  className="rounded p-1 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"
                  aria-label="Delete game log"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

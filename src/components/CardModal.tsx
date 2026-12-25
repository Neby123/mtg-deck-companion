import React, { useEffect, useRef, useState } from 'react';
import { Compass, ExternalLink, RefreshCw, X } from 'lucide-react';
import type { CardGuideEntry, ScryfallCard } from '../schema/deckSchema';
import { ManaCostPips, ManaText } from './ManaPips';

interface CardModalProps {
  cardName: string | null;
  cardData: ScryfallCard | null;
  roles?: string[];
  deckName?: string;
  deckGuideEntry?: CardGuideEntry | null;
  onClose: () => void;
}

export const CardModal: React.FC<CardModalProps> = ({
  cardName,
  cardData,
  roles = [],
  deckName,
  deckGuideEntry,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [faceIndex, setFaceIndex] = useState(0);

  useEffect(() => {
    setFaceIndex(0);
  }, [cardName]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (cardName && !dlg.open) {
      dlg.showModal();
    } else if (!cardName && dlg.open) {
      dlg.close();
    }
  }, [cardName]);

  const hasFaces = Boolean(cardData?.faces && cardData.faces.length > 1);
  const activeFace = hasFaces && cardData ? cardData.faces[faceIndex % cardData.faces.length] : null;
  const displayTitle = activeFace?.name || cardData?.name || cardName || '';
  const displayMana = activeFace?.manaCost ?? cardData?.manaCost ?? '';
  const displayType = activeFace?.typeLine ?? cardData?.typeLine ?? '';
  const displayOracle = activeFace?.oracleText ?? cardData?.oracleText ?? 'Oracle text unavailable offline.';
  const displayImage = activeFace?.imageNormal || cardData?.imageNormal || '';

  return (
    <dialog
      ref={dialogRef}
      className="mtg-dialog max-h-[90dvh] overflow-y-auto"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label={displayTitle || 'Card details'}
    >
      {cardName && (
        <div className="p-4 sm:p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold text-gold-400">{displayTitle}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span>{displayType}</span>
                <ManaCostPips manaCost={displayMana} size="sm" />
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-panel p-2 text-slate-300 hover:border-gold-500/50 hover:text-white"
              aria-label="Close card dialog"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {displayImage && (
            <div className="relative mb-4 flex justify-center">
              <img
                src={displayImage}
                alt={displayTitle}
                fetchPriority="high"
                className="max-h-72 rounded-xl border border-slate-700/80 shadow-lg"
              />
            </div>
          )}

          {hasFaces && (
            <button
              type="button"
              onClick={() => setFaceIndex((i) => i + 1)}
              className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-gold-500/40 bg-gold-500/10 px-3 py-1.5 text-xs font-medium text-gold-400 hover:bg-gold-500/20"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Flip / View Other Face
            </button>
          )}

          <div className="rounded-xl border border-slate-700/70 bg-obsidian/70 p-3 text-sm leading-relaxed text-slate-200 whitespace-pre-line">
            <ManaText text={displayOracle} />
          </div>

          {deckGuideEntry && (
            <div className="mt-3 rounded-xl border border-gold-500/30 bg-gold-500/10 p-3 text-xs leading-relaxed text-amber-50">
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-gold-400">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Role in {deckName || 'this deck'}
              </div>
              <p className="text-slate-100">
                <ManaText text={deckGuideEntry.purpose} />
              </p>
              {deckGuideEntry.playTip && (
                <p className="mt-1.5 border-t border-gold-500/20 pt-1.5 text-amber-200">
                  <strong className="text-gold-400">
                    {deckGuideEntry.category === 'special_land' ? 'When & how to play:' : 'Play tip:'}
                  </strong>{' '}
                  <ManaText text={deckGuideEntry.playTip} />
                </p>
              )}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {cardData?.setCode && (
              <span className="rounded-md border border-slate-700 bg-panel px-2 py-0.5 text-[11px] text-slate-300">
                <span className="font-mono">{cardData.setCode}</span>, {cardData.rarity}
              </span>
            )}
            {roles.map((r) => (
              <span
                key={r}
                className="rounded-md border border-gold-500/30 bg-gold-500/10 px-2 py-0.5 text-[11px] font-medium text-gold-400"
              >
                {r.replace('_', ' ')}
              </span>
            ))}
          </div>

          {cardData?.keywords && cardData.keywords.length > 0 && (
            <p className="mt-2 text-xs text-slate-400">
              <strong className="text-slate-300">Keywords:</strong> {cardData.keywords.join(', ')}
            </p>
          )}

          {cardData?.legalities && (
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
              {(['commander', 'pioneer', 'paupercommander'] as const).map((fmt) => {
                const status = cardData.legalities[fmt] ?? 'unknown';
                const badgeCls =
                  status === 'legal'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : status === 'banned'
                      ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                      : 'border-slate-700 bg-panel text-slate-400';
                return (
                  <div key={fmt} className={`rounded-md border px-2 py-1 ${badgeCls}`}>
                    <div className="text-[11px] opacity-80">{fmt === 'paupercommander' ? 'PDH' : fmt === 'commander' ? 'Commander' : 'Pioneer'}</div>
                    <div className="font-semibold capitalize">{status.replace('_', ' ')}</div>
                  </div>
                );
              })}
            </div>
          )}

          {cardData?.scryfallUri && (
            <div className="mt-4 flex justify-end">
              <a
                href={cardData.scryfallUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300"
              >
                View on Scryfall <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
};

import React from 'react';

const COLOR_STYLES: Record<string, string> = {
  W: 'bg-[#f4e9c7] text-[#2b2416] border-[#d9c892]',
  U: 'bg-[#2c75b8] text-white border-[#5aa5e8]',
  B: 'bg-[#2d2538] text-[#e4d7f5] border-[#7b6796]',
  R: 'bg-[#c94a32] text-white border-[#f0836c]',
  G: 'bg-[#2e7d47] text-white border-[#67bd82]',
  C: 'bg-[#64707d] text-white border-[#9aa5b1]',
  S: 'bg-[#223447] text-[#cfe8ff] border-[#6fb3e0]',
};

const TapIcon: React.FC<{ size: 'xs' | 'sm' | 'md' }> = ({ size }) => {
  const dim = size === 'xs' ? 'h-4 w-4 align-[-2px]' : size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  const iconDim = size === 'xs' ? 'h-2.5 w-2.5' : size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border border-slate-500/60 bg-panel text-slate-100 leading-none ${dim}`}
      aria-label="Tap"
      title="Tap"
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={iconDim}
        aria-hidden="true"
      >
        <path d="M12.5 8a4.5 4.5 0 1 1-1.32-3.18L13.5 7" />
        <path d="M13.5 3.5V7H10" />
      </svg>
    </span>
  );
};

export const ManaPip: React.FC<{ symbol: string; size?: 'xs' | 'sm' | 'md' }> = ({ symbol, size = 'sm' }) => {
  const clean = symbol.replace(/[{}]/g, '').toUpperCase();
  if (clean === 'T') {
    return <TapIcon size={size} />;
  }
  const isSingleColor = clean in COLOR_STYLES;
  const cls = isSingleColor
    ? COLOR_STYLES[clean]
    : clean.includes('/')
      ? clean.endsWith('/P')
        ? COLOR_STYLES[clean[0]] ?? 'bg-panel text-gold-400 border-gold-500/40'
        : 'bg-panel text-gold-400 border-gold-500/40'
      : 'bg-[#333c4d] text-slate-100 border-slate-500/40';
  const dim =
    size === 'xs'
      ? 'h-4 min-w-[1rem] text-[9px] px-0.5 align-[-2px]'
      : size === 'sm'
        ? 'h-5 min-w-[1.25rem] text-[10px] px-1'
        : 'h-6 min-w-[1.5rem] text-xs px-1';
  const label = clean === 'S' ? 'Snow mana' : clean.endsWith('/P') ? `Phyrexian ${clean[0]}` : `Mana ${clean}`;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border font-mono font-bold leading-none ${dim} ${cls}`}
      aria-label={label}
      title={label}
    >
      {clean}
    </span>
  );
};

const MANA_GROUP_RE = /((?:\{[0-9WUBRGCXYZTPSE/]+\})+)/gi;
const MANA_GROUP_EXACT_RE = /^(?:\{[0-9WUBRGCXYZTPSE/]+\})+$/i;
const MANA_SINGLE_RE = /\{[0-9WUBRGCXYZTPSE/]+\}/gi;

export const ManaText: React.FC<{ text: string }> = ({ text }) => {
  if (!text.includes('{')) return <>{text}</>;
  const parts = text.split(MANA_GROUP_RE);
  return (
    <>
      {parts.map((part, idx) => {
        if (MANA_GROUP_EXACT_RE.test(part)) {
          const syms = part.match(MANA_SINGLE_RE) ?? [];
          return (
            <span key={idx} className="mx-0.5 inline-flex items-center gap-[2px] whitespace-nowrap align-[-2px]">
              {syms.map((sym, sIdx) => (
                <ManaPip key={`${idx}-${sIdx}`} symbol={sym} size="xs" />
              ))}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};

export const ColorIdentityPips: React.FC<{ colors: string[]; size?: 'sm' | 'md' }> = ({ colors, size = 'sm' }) => {
  const list = colors.length > 0 ? colors : ['C'];
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Color identity ${list.join(', ')}`}>
      {list.map((c) => (
        <ManaPip key={c} symbol={c} size={size} />
      ))}
    </span>
  );
};

export const ManaCostPips: React.FC<{ manaCost: string; size?: 'sm' | 'md' }> = ({ manaCost, size = 'sm' }) => {
  if (!manaCost) return null;
  const matches = manaCost.match(/\{[^}]+\}/g);
  if (!matches) {
    return <span className="font-mono text-xs text-slate-400">{manaCost}</span>;
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-0.5">
      {matches.map((sym, idx) => (
        <ManaPip key={`${sym}-${idx}`} symbol={sym} size={size} />
      ))}
    </span>
  );
};

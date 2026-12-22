import React from 'react';

const COLOR_STYLES: Record<string, string> = {
  W: 'bg-[#f4e9c7] text-[#2b2416] border-[#d9c892]',
  U: 'bg-[#2c75b8] text-white border-[#5aa5e8]',
  B: 'bg-[#2d2538] text-[#e4d7f5] border-[#7b6796]',
  R: 'bg-[#c94a32] text-white border-[#f0836c]',
  G: 'bg-[#2e7d47] text-white border-[#67bd82]',
  C: 'bg-[#64707d] text-white border-[#9aa5b1]',
};

export const ManaPip: React.FC<{ symbol: string; size?: 'sm' | 'md' }> = ({ symbol, size = 'sm' }) => {
  const clean = symbol.replace(/[{}]/g, '').toUpperCase();
  const isSingleColor = clean in COLOR_STYLES;
  const cls = isSingleColor
    ? COLOR_STYLES[clean]
    : clean.includes('/')
      ? 'bg-panel text-gold-400 border-gold-500/40'
      : 'bg-[#333c4d] text-slate-100 border-slate-500/40';
  const dim = size === 'sm' ? 'h-5 min-w-[1.25rem] text-[10px]' : 'h-6 min-w-[1.5rem] text-xs';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border px-1 font-mono font-bold leading-none ${dim} ${cls}`}
      aria-label={`Mana ${clean}`}
    >
      {clean}
    </span>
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

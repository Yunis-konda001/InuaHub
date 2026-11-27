import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Mountain, Search } from 'lucide-react';
import ToolShell, { ToolHeader } from '../../components/tools/ToolShell';
import { FELLOWSHIPS, FELLOWSHIPS_DISCLAIMER } from '../../config/fellowships';

function hostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export default function Fellowships() {
  const [q, setQ] = useState('');
  useEffect(() => { document.title = 'Fellowships & summits — InuaHub'; }, []);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return FELLOWSHIPS;
    return FELLOWSHIPS.filter((f) => f.name.toLowerCase().includes(needle) || f.url.toLowerCase().includes(needle));
  }, [q]);

  return (
    <ToolShell header={
      <ToolHeader
        icon={Mountain}
        eyebrow="Free tool"
        title="Fellowships & summits"
        intro="A curated list of fellowships, leadership programmes, summits and related opportunities — each with a link to the official website."
      />
    }>
      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/90 px-5 py-4 text-[14px] leading-relaxed text-amber-950">
        <p className="font-semibold text-amber-950/90 mb-1">Please note</p>
        <p>{FELLOWSHIPS_DISCLAIMER}</p>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-4">
        <label className="flex-1 block">
          <span className="text-sm font-semibold text-ink">Search the list</span>
          <span className="mt-1.5 relative flex items-center">
            <Search size={17} className="absolute left-3.5 text-ink-soft pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Type a name, e.g. Acumen, One Young World…"
              className="w-full min-h-11 rounded-full border border-line bg-surface pl-10 pr-4 text-[14px] font-medium tracking-[-0.01em] focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
          </span>
        </label>
        <p className="text-sm text-ink-soft sm:pb-3 shrink-0">
          {list.length === FELLOWSHIPS.length
            ? `${FELLOWSHIPS.length} opportunities`
            : `${list.length} of ${FELLOWSHIPS.length} shown`}
        </p>
      </div>

      {list.length === 0 ? (
        <p className="mt-10 text-center text-ink-soft">Nothing matched “{q}”. Try another word.</p>
      ) : (
        <ul className="mt-6 space-y-2.5" aria-label="Fellowships and summits">
          {list.map((f, i) => (
            <li key={f.id}>
              <a
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 sm:gap-4 rounded-2xl border border-line bg-surface px-3.5 sm:px-5 py-3.5 sm:py-4 shadow-[0_10px_28px_-24px_rgba(7,41,77,0.55)] transition-all hover:border-brand/30 hover:shadow-[0_18px_40px_-24px_rgba(7,41,77,0.45)] hover:-translate-y-0.5"
              >
                <span className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-brand text-white text-[12px] sm:text-[13px] font-bold flex items-center justify-center tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[14.5px] sm:text-[15px] tracking-[-0.015em] text-ink group-hover:text-brand leading-snug">
                    {f.name}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-ink-soft truncate">{hostLabel(f.url)}</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 shrink-0 rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  Visit site
                  <ExternalLink size={13} aria-hidden="true" />
                </span>
                <ExternalLink size={16} className="sm:hidden shrink-0 text-ink-soft group-hover:text-brand" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </ToolShell>
  );
}

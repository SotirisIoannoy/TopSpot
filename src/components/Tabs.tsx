/** Underlined tabs (leaderboards, saved lists). */
export function UnderlineTabs<T extends string>({ label, tabs, current, onPick }: {
  label: string;
  tabs: { id: T; label: string }[];
  current: T;
  onPick: (id: T) => void;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-5 border-b border-line">
      {tabs.map((t) => {
        const sel = t.id === current;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={sel ? 'true' : 'false'}
            onClick={() => onPick(t.id)}
            className="-mb-px h-11 cursor-pointer border-0 border-b-[3px] border-solid bg-transparent p-0 text-[15px] font-bold tabular-nums"
            style={{ borderBottomColor: sel ? 'var(--accent)' : 'rgba(0,0,0,0)', color: sel ? 'var(--ink)' : 'var(--ink-muted)' }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

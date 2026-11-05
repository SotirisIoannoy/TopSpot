import { BookmarkSimple, Camera, Compass, Trophy, User, type Icon } from '@phosphor-icons/react';
import { useLocation, useNavigate } from 'react-router-dom';

export type TabId = 'discover' | 'top' | 'upload' | 'saved' | 'profile';

export const TABS: { id: TabId; path: string; label: string; Icon: Icon }[] = [
  { id: 'discover', path: '/', label: 'discover', Icon: Compass },
  { id: 'top', path: '/top', label: 'top', Icon: Trophy },
  { id: 'upload', path: '/add', label: 'add a spot', Icon: Camera },
  { id: 'saved', path: '/saved', label: 'saved', Icon: BookmarkSimple },
  { id: 'profile', path: '/you', label: 'you', Icon: User },
];

export function tabOf(pathname: string): TabId {
  return TABS.find((t) => t.path === pathname)?.id ?? 'discover';
}

/** Bottom tab bar. Fill icon on the active tab, bold elsewhere. "add a spot" is a pill. */
export function TabBar({ onSelect }: { onSelect: (tab: TabId) => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = tabOf(pathname);
  return (
    <nav
      aria-label="Main"
      className="relative z-10 box-border grid h-[72px] shrink-0 grid-cols-5 border-t border-line bg-bg px-1 pb-1.5"
    >
      {TABS.map(({ id, path, label, Icon }) => {
        const cur = current === id;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-current={cur ? 'page' : 'false'}
            onClick={() => { onSelect(id); navigate(path); }}
            className="ts-press ts-press-sm flex cursor-pointer flex-col items-center justify-center gap-[3px] border-0 bg-transparent text-[11px] font-bold"
            style={{ color: cur ? 'var(--ink)' : 'var(--ink-muted)' }}
          >
            {id === 'upload' ? (
              <span
                className="grid h-9 w-[52px] place-items-center rounded-full"
                style={{ background: cur ? 'var(--accent)' : 'var(--primary)', color: cur ? 'var(--on-accent)' : 'var(--on-primary)' }}
              >
                <Icon size={22} weight="fill" aria-hidden />
              </span>
            ) : (
              <>
                <Icon size={24} weight={cur ? 'fill' : 'bold'} aria-hidden />
                <span>{label}</span>
              </>
            )}
          </button>
        );
      })}
    </nav>
  );
}

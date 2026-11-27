import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import ChatBubble from '../ai/ChatBubble';
import { Suspense, useEffect, useState } from 'react';
import Logo from './Logo';
import Avatar from '../ui/Avatar';
import NotificationBell from './NotificationBell';
import HeaderSearch from './HeaderSearch';
import ThemeToggle from './ThemeToggle';
import { AccessibilityButton } from '../accessibility/AccessibilityPanel';
import { useAuth } from '../../context/AuthContext';
import { PageSkeleton } from '../ui/Skeletons';
import { LogOut, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useUnreadMessages } from '../../hooks/useUnreadMessages';
import { MOBILE_TABS, ROLE_LABEL, ROLE_NAV, homeFor } from '../../config/roles';

// true/false as the device goes online/offline
function useOnline() {
  const [on, setOn] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  useEffect(() => {
    const up = () => setOn(true); const down = () => setOn(false);
    window.addEventListener('online', up); window.addEventListener('offline', down);
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down); };
  }, []);
  return on;
}

// One layout for all three dashboards; the sidebar links depend on the role (see config/roles.js).

export default function AppLayout() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const online = useOnline();
  // Desktop: the sidebar can be collapsed to icons only (spec 6.1). Remembered on this device.
  const [collapsed, setCollapsed] = useState(() => { try { return localStorage.getItem('InuaHub-sidebar') === 'collapsed'; } catch { return false; } });
  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    try { localStorage.setItem('InuaHub-sidebar', next ? 'collapsed' : 'open'); } catch { /* private mode: not remembered */ }
  };
  const label = collapsed ? 'md:sr-only' : '';
  const role = user?.role || 'student';
  const NAV = ROLE_NAV[role] || ROLE_NAV.student;
  const isStudent = role === 'student';
  const unread = useUnreadMessages(role === 'student' || role === 'mentor');

  // Same type scale as the public site (Plus Jakarta Sans + smoothing from index.css).
  useEffect(() => {
    document.documentElement.classList.add('dash');
    return () => document.documentElement.classList.remove('dash');
  }, []);

  // CuraNet-style pills: active = solid fill, idle = soft text (same language as LandingNav).
  const linkCls = ({ isActive }) =>
    `group relative flex items-center gap-3 min-h-10 mx-2.5 px-3.5 rounded-full text-[13.5px] font-semibold tracking-[-0.01em] transition-colors ${collapsed ? 'md:justify-center md:mx-2 md:px-0 md:w-10 md:h-10 md:min-h-10' : ''} ${isActive
      ? 'bg-accent text-night shadow-[0_10px_22px_-14px_rgba(255,198,0,0.95)]'
      : 'text-white/72 hover:text-white hover:bg-white/10'}`;

  return (
    <div className={`min-h-screen bg-paper transition-[padding] ${collapsed ? 'md:pl-[96px]' : 'md:pl-[268px]'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:p-3 focus:bg-surface">Skip to content</a>

      {/* Desktop sidebar (floating dark panel) / mobile drawer */}
      <aside className={`side fixed z-40 inset-y-0 left-0 md:inset-y-3 md:left-3 w-64 ${collapsed ? 'md:w-[80px]' : 'md:w-[248px]'} bg-night md:rounded-[28px] flex flex-col shadow-[0_24px_60px_-28px_rgba(7,41,77,0.65)] transition-[transform,width] duration-300 md:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className={`flex items-center gap-2 pl-5 pr-4 pt-6 pb-3 ${collapsed ? 'md:justify-center md:px-0' : ''}`}>
          <span className={collapsed ? 'md:hidden' : ''}><Logo light size="md" /></span>
          {collapsed && <span className="hidden md:inline-flex" aria-label="InuaHub"><Logo light markOnly size="sm" /></span>}
        </div>
        {!isStudent && (
          <p className={`mb-1 pl-5 pr-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-accent/90 ${label}`}>
            {ROLE_LABEL[role]} dashboard
          </p>
        )}
        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden py-3" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={linkCls} onClick={() => setMenuOpen(false)} title={collapsed ? n.label : undefined}>
              <span className="relative shrink-0">
                <n.icon size={18} strokeWidth={2.15} aria-hidden="true" />
                {n.badge && unread > 0 && collapsed && <span className="hidden md:block absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-accent ring-2 ring-night" aria-hidden="true" />}
              </span>
              <span className={`${label} flex-1`}>{n.label}</span>
              {n.badge && unread > 0 && (
                <span className={`min-w-5 h-5 px-1.5 rounded-full bg-white text-night text-[11px] font-bold flex items-center justify-center ${collapsed ? 'md:hidden' : ''}`} aria-label={`${unread} unread`}>
                  {unread > 99 ? '99+' : unread}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="px-2.5 pb-4 pt-2 space-y-1 border-t border-white/10 mx-2.5">
          <Link to="/logout" title={collapsed ? 'Log out' : undefined}
            className={`flex items-center gap-3 min-h-10 px-3.5 rounded-full text-[13.5px] font-semibold tracking-[-0.01em] text-white/70 hover:text-white hover:bg-white/10 ${collapsed ? 'md:justify-center md:px-0 md:w-10 md:mx-auto' : ''}`}>
            <LogOut size={18} aria-hidden="true" className="shrink-0" /><span className={label}>Log out</span>
          </Link>
          <button type="button" onClick={toggleCollapsed} aria-expanded={!collapsed} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`hidden md:flex mt-2 w-10 h-10 rounded-full bg-white text-brand items-center justify-center shadow-md hover:bg-accent transition-colors ${collapsed ? 'mx-auto' : 'ml-auto'}`}>
            {collapsed ? <PanelLeftOpen size={18} aria-hidden="true" /> : <PanelLeftClose size={18} aria-hidden="true" />}
          </button>
        </div>
      </aside>
      {menuOpen && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setMenuOpen(false)} aria-hidden />}

      <header className="sticky top-0 z-20 bg-paper/85 backdrop-blur-md border-b border-line/70">
        <div className="flex items-center gap-3 h-[4.25rem] px-4 md:px-8 max-w-[1200px] mx-auto">
          <button className="md:hidden min-w-10 min-h-10 rounded-full border border-line bg-surface hover:bg-brand-soft inline-flex items-center justify-center" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <HeaderSearch />
          <div className="flex items-center gap-1 shrink-0 ml-auto rounded-full border border-line/80 bg-surface/90 p-1 shadow-[0_8px_24px_-18px_rgba(7,41,77,0.45)]">
            <AccessibilityButton className="rounded-full text-ink-soft hover:text-ink min-w-9 min-h-9" />
            <ThemeToggle className="!min-w-9 !min-h-9" />
            <NotificationBell />
            <NavLink to={isStudent ? '/profile' : homeFor(user)} className="flex items-center gap-2 min-h-9 pl-0.5 pr-2.5 rounded-full hover:bg-brand-soft">
              <Avatar user={user} />
              <span className="hidden sm:block text-[13.5px] font-semibold tracking-[-0.01em] text-ink">{user?.firstName}</span>
            </NavLink>
          </div>
        </div>
      </header>

      {!online && (
        <p role="status" className="bg-warning-soft text-warning-ink text-sm font-semibold text-center px-4 py-2 border-b border-warning/30">
          You are offline. You can read lessons you opened before; other pages need internet.
        </p>
      )}

      <main id="main" className={`px-4 md:px-8 py-6 md:py-8 ${isStudent ? 'pb-24' : 'pb-10'} md:pb-8 max-w-[1200px] mx-auto`}>
        <Suspense fallback={<PageSkeleton />}><Outlet /></Suspense>
      </main>

      {/* InuaHub AI floating bubble (free) on every dashboard page except the full chat (spec 13.2) */}
      {pathname !== '/ai' && !/^\/(messages|mentorship\/(book|sessions))/.test(pathname) && <ChatBubble className={isStudent ? 'right-4 bottom-20 md:bottom-6' : 'right-4 bottom-6'} />}

      {/* Mobile bottom tab bar (students) */}
      {isStudent && (
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-20 rounded-full border border-line bg-surface/95 backdrop-blur shadow-[0_16px_40px_-20px_rgba(7,41,77,0.45)] grid grid-cols-5 px-1 py-1" aria-label="Quick">
        {NAV.filter((n) => MOBILE_TABS.includes(n.to)).map((n) => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => `flex flex-col items-center justify-center gap-0.5 min-h-12 rounded-full text-[11px] font-semibold tracking-[-0.01em] ${isActive ? 'bg-brand text-white' : 'text-ink-soft hover:bg-brand-soft'}`}>
            <n.icon size={18} strokeWidth={2.15} aria-hidden="true" />{n.label.replace('My ', '')}
          </NavLink>
        ))}
      </nav>
      )}
    </div>
  );
}

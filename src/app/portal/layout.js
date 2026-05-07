'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function LogoMark() {
  return (
    <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="8" width="22" height="22" rx="7" fill="#4f7df5" />
      <rect x="14" y="4" width="22" height="22" rx="7" fill="#f97316" opacity=".85" />
      <text x="24" y="22" textAnchor="middle" fontFamily="Outfit, Inter, sans-serif" fontWeight="800" fontSize="16" fill="#fff">j</text>
    </svg>
  );
}

const NAV_ITEMS = [
  { label: 'Overview', href: '/portal', icon: '🏠' },
  { label: 'Agent Chat', href: '/portal/chat', icon: '💬' },
  { label: 'Portfolio Content', href: '/portal/content', icon: '📁' },
  { label: 'Integrations', href: '/portal/integrations', icon: '🔌' },
  { label: 'Deployment', href: '/portal/deploy', icon: '🚀' },
  { label: 'Settings', href: '/portal/settings', icon: '⚙️' },
];

export default function PortalLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="portal-layout">
      {/* Sidebar */}
      <aside className="portal-sidebar">
        <Link href="/" className="portal-sidebar__logo">
          <LogoMark />
          <span className="portal-sidebar__logo-text">jaro<span className="portal-sidebar__logo-dot">.</span>works</span>
        </Link>
        
        <nav className="portal-nav">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`portal-nav__link ${isActive ? 'portal-nav__link--active' : ''}`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="portal-sidebar__footer">
          <div className="portal-user">
            <div className="portal-user__avatar">J</div>
            <div className="portal-user__info">
              <span className="portal-user__name">Jarod Barrera</span>
              <span className="portal-user__tier">Employ Tier</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="portal-main">
        <div className="portal-main__inner">
          {children}
        </div>
      </main>
    </div>
  );
}

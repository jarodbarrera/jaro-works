'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LogoMark from '@/components/LogoMark';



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

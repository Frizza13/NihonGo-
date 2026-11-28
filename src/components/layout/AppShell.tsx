import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
import { DesktopSidebar } from './DesktopSidebar';
import { MenuDrawer } from './MenuDrawer';

interface AppShellProps {
  children: ReactNode;
  showBottomNav?: boolean;
  hideSidebar?: boolean;
}

export function AppShell({
  children,
  showBottomNav = false,
  hideSidebar = false,
}: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-jp-pattern-cream text-sumi">
      {!hideSidebar && <DesktopSidebar />}

      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        <main className="flex-1 flex flex-col">{children}</main>
        {showBottomNav && <BottomNav />}
      </div>

      <MenuDrawer />
    </div>
  );
}

import { NavLink } from 'react-router-dom';

const TABS = [
  { to: '/', label: 'Beranda', icon: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z' },
  { to: '/koleksi', label: 'Koleksi', icon: 'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5zm4 3h8M8 12h8M8 16h5' },
  { to: '/favorit', label: 'Favorit', icon: 'M12 20.5s-7-4.5-9-9a5.2 5.2 0 0 1 9-4.7A5.2 5.2 0 0 1 21 11.5c-2 4.5-9 9-9 9z' },
  { to: '/akun', label: 'Akun', icon: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0' },
];

export function BottomNav() {
  return (
    <nav
      aria-label="Navigasi Bawah Mobile"
      className="md:hidden sticky bottom-0 z-30 bg-rice/95 backdrop-blur-md border-t border-sand px-2 pt-1.5 pb-safe grid grid-cols-4 gap-1 shadow-[0_-4px_16px_rgba(42,29,24,0.06)]"
    >
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className={({ isActive }) =>
            `min-h-[48px] flex flex-col items-center justify-center py-1 rounded-2xl transition ${
              isActive ? 'text-vermilion bg-vermilion/10' : 'text-sumiMuted hover:text-sumi'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill={isActive ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={tab.icon} />
              </svg>
              <span className="text-[10px] font-bold mt-0.5">{tab.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

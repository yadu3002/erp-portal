'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/orders', label: 'Orders' },
  { href: '/new-order', label: '+ New' },
  { href: '/expenses', label: 'Expenses' },
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/settings', label: 'Settings' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-20 border-b border-[#e2e8f0] bg-white/95 px-2 sm:px-4 py-2 backdrop-blur-sm">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-[14px] sm:text-[15px] font-bold tracking-tight text-[#14b8a6] shrink-0">
          Sense <span className="font-normal text-[#64748b]">gt</span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3 w-full sm:w-auto">
          <div className="flex gap-0.5 flex-1 sm:flex-initial justify-between sm:justify-start min-w-0">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href === '/orders' && pathname === '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2 sm:px-2.5 py-1.5 rounded-lg text-[10px] sm:text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#14b8a6] text-black'
                      : 'text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="hidden sm:block text-[11px] font-mono bg-[#f1f5f9] border border-[#e2e8f0] px-2.5 py-1 rounded-full text-[#64748b] cursor-pointer shrink-0">
            Owner
          </div>
        </div>
      </div>
    </nav>
  );
}

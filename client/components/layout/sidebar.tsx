'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { BookOpen, LayoutTemplate, BarChart2, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import DarkModeToggle from './dark-mode-toggle';

const navItems = [
  { href: '/journal', icon: BookOpen, label: 'Journal' },
  { href: '/templates', icon: LayoutTemplate, label: 'Modèles' },
  { href: '/recap', icon: BarChart2, label: 'Récapitulatif' },
  { href: '/user', icon: User, label: 'Profil' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav className="fixed bottom-0 left-0 right-0 md:left-0 md:top-0 md:w-20 md:h-full bg-white dark:bg-[#12322A] border-t md:border-t-0 md:border-r border-gray-200 dark:border-gray-700 flex md:flex-col items-center justify-around md:justify-start md:pt-8 md:gap-6 z-50">
      {navItems.map(({ href, icon: Icon, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'flex flex-col items-center gap-1 p-2 rounded-lg transition-colors',
            pathname === href
              ? 'text-[#F9B023]'
              : 'text-gray-500 dark:text-gray-400 hover:text-[#F9B023]',
          )}
          title={label}
        >
          <Icon className="h-6 w-6" />
          <span className="text-xs hidden md:block">{label}</span>
        </Link>
      ))}
      <div className="md:mt-auto md:mb-4 flex md:flex-col items-center gap-2">
        <DarkModeToggle />
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="p-2 text-gray-500 hover:text-red-500 transition-colors"
          title="Déconnexion"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </nav>
  );
}

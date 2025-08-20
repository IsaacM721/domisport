
'use client'

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/create-game': 'Create a New Game',
  '/dashboard/games': 'Find a Game',
  '/dashboard/chat': 'Team Chat',
  '/dashboard/notifications': 'Notification Center',
};

const getTitle = (pathname: string): string => {
    if (pathname.startsWith('/dashboard/games/')) {
        return 'Game Details';
    }
    return titles[pathname] || 'Bro Ball';
}


export function DashboardHeader() {
  const pathname = usePathname();
  const title = getTitle(pathname);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/50 px-6 backdrop-blur-sm sticky top-0 z-30 sm:justify-start sm:gap-4">
      <SidebarTrigger className="md:hidden" />
      <h2 className="text-xl font-headline font-semibold">{title}</h2>
    </header>
  );
}

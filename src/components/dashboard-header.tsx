
'use client'

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { MapPin, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/create-game': 'Create a New Game',
  '/dashboard/games': 'Find a Game',
  '/dashboard/friends': 'Amigos',
  '/dashboard/notifications': 'Notification Center',
  '/dashboard/profile': 'Mi Perfil'
};

const provinces = [
    "Santo Domingo, DR",
    "Santiago, DR",
    "Punta Cana, DR",
    "Puerto Plata, DR",
    "La Romana, DR",
];

const getTitle = (pathname: string): string => {
    if (pathname.startsWith('/dashboard/games/')) {
        return 'Game Details';
    }
    return titles[pathname] || 'DomiSport';
}


export function DashboardHeader() {
  const pathname = usePathname();
  const title = getTitle(pathname);
  const [selectedLocation, setSelectedLocation] = useState(provinces[0]);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/50 px-6 backdrop-blur-sm sticky top-0 z-30 sm:justify-start sm:gap-4">
      <SidebarTrigger className="md:hidden" />
       {pathname === '/dashboard/games' ? (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 -ml-2">
                    <MapPin className="size-5 text-primary" />
                    <h2 className="text-xl font-headline font-semibold">{selectedLocation}</h2>
                    <ChevronDown className="size-4 text-muted-foreground" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                {provinces.map(province => (
                    <DropdownMenuItem key={province} onClick={() => setSelectedLocation(province)}>
                        {province}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <h2 className="text-xl font-headline font-semibold">{title}</h2>
      )}
    </header>
  );
}

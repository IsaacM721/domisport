

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DashboardNav } from '@/components/dashboard-nav';
import { DashboardHeader } from '@/components/dashboard-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { GameFilters } from '@/components/game-filters';
import { Separator } from '@/components/ui/separator';
import { AuthProvider, ProtectRoute } from '@/hooks/use-auth';
import { UserProfile } from '@/components/user-profile';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <ProtectRoute>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <Logo className="size-8 text-primary" />
                <h1 className="text-xl font-headline font-semibold">DomiSport</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <div className="p-2">
                <DashboardNav />
              </div>
              <Separator />
              <GameFilters />
            </SidebarContent>
            <SidebarFooter>
              <UserProfile />
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <DashboardHeader />
            <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </ProtectRoute>
    </AuthProvider>
  );
}

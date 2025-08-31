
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

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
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
          <div className="flex items-center justify-between w-full">
            <Link href="/dashboard/profile" className="flex items-center gap-3">
              <Avatar className="size-8">
                <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="profile avatar" />
                <AvatarFallback>BB</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-sidebar-foreground">Big Bro</span>
                <span className="text-xs text-sidebar-foreground/70">Online</span>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="text-sidebar-foreground/70" asChild>
                <Link href="/login">
                    <LogOut className="size-4" />
                </Link>
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

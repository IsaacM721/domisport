'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { LayoutDashboard, Gamepad2, Users, Bell, User, PlusCircle } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Find Games', icon: LayoutDashboard },
  { href: '/dashboard/create-game', label: 'Create Game', icon: PlusCircle },
  { href: '/dashboard/friends', label: 'Amigos', icon: Users },
  { href: '/dashboard/profile', label: 'Mi Perfil', icon: User },
  { href: '/dashboard/notifications', label: 'Notification Center', icon: Bell },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            className="w-full"
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon className="size-4" />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

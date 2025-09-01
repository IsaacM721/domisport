
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

export function UserProfile() {
    const { user, loading } = useAuth();
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut(auth);
        router.push('/login');
    };

    if (loading) {
        return (
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                    <Skeleton className="size-8 rounded-full" />
                    <div className="flex flex-col gap-1">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-3 w-12" />
                    </div>
                </div>
            </div>
        )
    }

    if (!user) {
        return (
            <Button asChild className="w-full">
                <Link href="/login">Iniciar Sesión</Link>
            </Button>
        )
    }

    return (
        <div className="flex items-center justify-between w-full">
            <Link href="/dashboard/profile" className="flex items-center gap-3">
              <Avatar className="size-8">
                <AvatarImage src={user.photoURL || "https://placehold.co/40x40.png"} alt={user.displayName || 'User'} data-ai-hint="profile avatar" />
                <AvatarFallback>{user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-sidebar-foreground">{user.displayName || 'Usuario'}</span>
                <span className="text-xs text-sidebar-foreground/70">Online</span>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="text-sidebar-foreground/70" onClick={handleSignOut}>
                <LogOut className="size-4" />
            </Button>
          </div>
    )
}

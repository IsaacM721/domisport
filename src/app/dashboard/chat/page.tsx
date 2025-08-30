
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OldChatPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/dashboard/friends');
    }, [router]);

    return null;
}

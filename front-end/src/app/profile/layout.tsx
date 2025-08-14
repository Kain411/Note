'use client';

import React from 'react'
import { UserProvider } from '@/contexts/UserContext';

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <UserProvider>
                {children}
            </UserProvider>
        </div>
    );
}

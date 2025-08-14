'use client';

import React from 'react'
import Header from '@/components/Header'
import NavBar from '@/components/NavBar'
import { NoteProvider } from '@/contexts/NoteContext';
import { UserProvider } from '@/contexts/UserContext';
import { SearchProvider } from '@/contexts/SearchContext';

export default function NotesLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <SearchProvider>
                <UserProvider>
                    <NoteProvider>
                        <Header/>
                        <main className='flex'>
                            <NavBar/>
                            <div style={{ width: 'calc(100% - 300px)', height: 'calc(100vh - 90px)'}}>
                            {children}
                            </div>
                        </main>
                    </NoteProvider>
                </UserProvider>
            </SearchProvider>
        </div>
    );
}

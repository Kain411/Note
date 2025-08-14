'use client';

import { createContext, ReactNode, useContext, useState } from 'react';

interface SearchContextType {
    content: string
    handleSearch: (content: string) => void
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children } : { children: ReactNode }) {
    const [content, setContent] = useState<string>('');

    const handleSearch = (content: string) => {
        setContent(content.toLocaleLowerCase());
    }

    return (
        <SearchContext.Provider value={{ content, handleSearch }}>
            {children}
        </SearchContext.Provider>
    )
}

export function useSearch() {
    const context = useContext(SearchContext)
    if (!context) {
        throw new Error('useSearch must be used within a SearchProvider')
    }
    return context;
}
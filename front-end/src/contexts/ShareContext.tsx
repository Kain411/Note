// 'use client';

// import { ShareType } from '@/models/models';
// import { createContext, ReactNode, useContext, useState } from 'react';

// interface ShareContextType {
//     noteShare: ShareType[]
//     handleShare: (content: string) => void
// }

// const ShareContext = createContext<ShareContextType | undefined>(undefined)

// export function ShareProvider({ children } : { children: ReactNode }) {
//     const [noteShare, setNoteShare] = useState<ShareType[]>([])

//     const handleGet

//     return (
//         <ShareContext.Provider value={{ content, handleShare }}>
//             {children}
//         </ShareContext.Provider>
//     )
// }

// export function useShare() {
//     const context = useContext(ShareContext)
//     if (!context) {
//         throw new Error('useShare must be used within a ShareProvider')
//     }
//     return context;
// }
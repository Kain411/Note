'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { UserType } from '@/models/models';
import { getMe, updateUser } from '@/services/UserService';

interface UserContextType {
    currentUser: UserType | undefined
    setCurrentUser: (currentUser: UserType | undefined) => void
    handleGetMe: () => void
    handleUpdateUser: (data: UserType) => Promise<{ success: boolean, message: string }>
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children } : { children: ReactNode }) {

    const [currentUser, setCurrentUser] = useState<UserType | undefined>(undefined)

    const handleGetMe = async () => {
        const token = localStorage.getItem('token');
        console.log(token)
        if (!token) return;
        const result = await getMe(token);

        if (result.success) setCurrentUser(result.data);
    }

    const handleUpdateUser = async (data: UserType) => {
        const token = localStorage.getItem('token');
        if (!token) return;
        const result = await updateUser(data, token);

        if (result.success) setCurrentUser(data);

        return result;
    }

    return (
        <UserContext.Provider value={{ currentUser, setCurrentUser, handleGetMe, handleUpdateUser }}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext)
    if (!context) {
        throw new Error('useUser must be used within a UserProvider')
    }
    return context;
}
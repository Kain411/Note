'use client';

import { AuthLogin, AuthSignup } from '@/models/models';
import { login, signup } from '@/services/AuthService';
import { createContext, useContext, ReactNode } from 'react';

interface AuthContextType {
    handleLogin: (data: AuthLogin) => Promise<{ success: boolean, message: string }>
    handleSignup: (data: AuthSignup) => Promise<{ success: boolean, message: string }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children } : { children: ReactNode }) {

    const handleLogin = async (data: AuthLogin) => {
        console.log(data)
        const result = await login(data);

        if (result.success) {
            localStorage.setItem('token', result.token);
        }   

        return {
            success: result.success,
            message: result.message
        }
    } 

    const handleSignup = async (data: AuthSignup) => {
        const result = await signup(data);

        return {
            success: result.success,
            message: result.message
        }
    }

    return (
        <AuthContext.Provider value={{ handleLogin, handleSignup }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within a AuthProvider')
    } 
    return context;
}
import { API } from './API';
const API_URL = `${API}/auth`;

import { AuthLogin, AuthSignup } from '@/models/models';

export const login = async (data: AuthLogin) => {
    const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    return res.json();
}

export const signup = async (data: AuthSignup) => {
    const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    return res.json();
}

export const forgotPassword = async (data: AuthSignup) => {
    const res = await fetch(`${API_URL}/change-password`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })

    return res.json();
}
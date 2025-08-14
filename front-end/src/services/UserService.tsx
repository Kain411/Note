import { UserType } from '@/models/models';
import { API } from './API';
const API_URL = `${API}/users`;

export const getMe = async (token: string) => {
    console.log(token)
    const res = await fetch(`${API_URL}/me`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    });

    return res.json();
}

export const updateUser = async (data: UserType, token: string) => {
    const res = await fetch(`${API_URL}/update`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })

    return res.json();
}
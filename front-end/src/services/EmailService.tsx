import { EmailType } from '@/models/models';
import { API } from './API';
const API_URL = `${API}/email`;

const token = localStorage.getItem('token');

export const sendEmail = async (data: EmailType) => {
    const res = await fetch(`${API_URL}/sendEmail`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })

    return res.json();
}

export const getCode = async (email: string) => {
    const res = await fetch(`${API_URL}/code`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({email: email})
    })

    return res.json();
}
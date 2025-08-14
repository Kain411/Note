import { API } from "./API";
const API_URL = `${API}/shares`;

import { ShareSendType } from "@/models/models";
const token = localStorage.getItem('token');

export const postNewShare = async (data: ShareSendType) => {
    const res = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })

    return res.json();
}

export const getByUserID = async (userID: string) => {
    const res = await fetch(`${API_URL}/${userID}/receive`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })

    return res.json();
}
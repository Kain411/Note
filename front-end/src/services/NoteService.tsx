import { API } from './API';
const API_URL = `${API}/notes`;

import { NoteDataType, NoteSendType } from '@/models/models';
const token = localStorage.getItem('token');

export const postNewNote = async (data: NoteSendType) => {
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

export const getNotesByUserID = async (userID: string) => {
    const res = await fetch(`${API_URL}/${userID}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })

    return res.json();
}

export const putNoteByID = async (data: NoteDataType) => {
    const res = await fetch(`${API_URL}/${data.note._id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    })

    return res.json();
}

export const deleteNoteByID = async (data: NoteDataType) => {
    const res = await fetch(`${API_URL}/${data.note._id}/${data.action._id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    })

    return res.json();
}
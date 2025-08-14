'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { NoteSendType, NoteDataType, ShareType } from '@/models/models';
import { getNotesByUserID, postNewNote, putNoteByID, deleteNoteByID } from '@/services/NoteService';
import { useUser } from './UserContext';

interface NoteContextType {
    notes: NoteDataType[]
    category: string[]
    currentNote: NoteDataType | null
    currentNoteShare: ShareType | null
    setCurrentNote: (note: NoteDataType) => void
    setCurrentNoteShare: (note: ShareType) => void
    handlePostNewNote: (data: NoteSendType) => Promise<{ success: boolean, message: string }>
    handleGetNotesByUserID: (userID: string) => void
    handlePutNoteByID: (userID: string, data: NoteDataType) => Promise<{ success: boolean, message: string }>
    handleDeleteNoteByID: (userID: string, data: NoteDataType) => Promise<{ success: boolean, message: string }>
}

const NoteContext = createContext<NoteContextType | undefined>(undefined)

export function NoteProvider({ children } : { children: ReactNode }) {

    const [notes, setNotes] = useState<NoteDataType[]>([])
    const [category, setCategory] = useState<string[]>([]);

    const [currentNote, setCurrentNote] = useState<NoteDataType | null>(null)
    const [currentNoteShare, setCurrentNoteShare] = useState<ShareType | null>(null)

    const handlePostNewNote = async (data: NoteSendType) => {
        const result = await postNewNote(data);

        if (result.success) handleGetNotesByUserID(data.userID);

        return result;
    }

    const handleGetNotesByUserID = async (userID: string) => {
        const result = await getNotesByUserID(userID);

        if (result.success) {
            setNotes(result.data);
            const res: string[] = [];
            for (const data of result.data) {
                if (!res.includes(data.note.type)) res.push(data.note.type)
            }
            setCategory(res);
        }
    }

    const handlePutNoteByID = async (userID: string, data: NoteDataType) => {
        const result = await putNoteByID(data);

        if (result.success) {
            await handleGetNotesByUserID(userID);
            setCurrentNote(data)
        }

        return result;
    }

    const handleDeleteNoteByID = async (userID: string, data: NoteDataType) => {
        const result = await deleteNoteByID(data);

        if (result.success) {
            await handleGetNotesByUserID(userID);
        }

        return result;
    }

    return (
        <NoteContext.Provider value={{ notes, category, currentNote, currentNoteShare, setCurrentNote, setCurrentNoteShare, handlePostNewNote, handleGetNotesByUserID, handlePutNoteByID, handleDeleteNoteByID }}>
            {children}
        </NoteContext.Provider>
    )
}

export function useNote() {
    const context = useContext(NoteContext)
    if (!context) {
        throw new Error('useHome must be used within a HomeProvider')
    }
    return context;
}
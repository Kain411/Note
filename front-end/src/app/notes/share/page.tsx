'use client';

import Note from '@/components/Note';
import { useEffect, useState } from 'react';
import { useNote } from '@/contexts/NoteContext';
import { NoteDataType } from '@/models/models';
import { useSearch } from '@/contexts/SearchContext';
import { getByUserID } from '@/services/ShareService';
import { useUser } from '@/contexts/UserContext';

export default function NoteSharePage() {
    
    const { notes } = useNote();
    const { content } = useSearch();
    const { currentUser } = useUser();
    const [notesPage, setNotesPage] = useState<NoteDataType[]>([]);

    useEffect(() => {
        const get = async () => {
            if (!currentUser) return;
            const result = await getByUserID(currentUser?._id);

            if (result.success) setNotesPage(result.data);
        }
        get();
    }, [notes])

    useEffect(() => {
        const tmp: NoteDataType[] = [];

        for (let data of notes) {
            if (!data.action.deleted && data.action.important) {
                if (content.length===0) tmp.push(data);
                else if (data.note.title.toLocaleLowerCase().includes(content) || data.note.content.toLocaleLowerCase().includes(content)) {
                    tmp.push(data);
                }
            }
        }
        setNotesPage(tmp);

    }, [notes, content])

    console.log(notesPage)

    return (
        <Note notes={notesPage} />
    )
} 
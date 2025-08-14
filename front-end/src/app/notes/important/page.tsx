'use client';

import Note from '@/components/Note';
import { useEffect, useState } from 'react';
import { useNote } from '@/contexts/NoteContext';
import { NoteDataType } from '@/models/models';
import { useSearch } from '@/contexts/SearchContext';

export default function NoteImportantPage() {
    
    const { notes } = useNote();
    const { content } = useSearch();
    const [notesPage, setNotesPage] = useState<NoteDataType[]>([]);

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

    return (
        <Note notes={notesPage} />
    )
} 
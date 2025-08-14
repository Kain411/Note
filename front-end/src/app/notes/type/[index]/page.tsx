'use client';

import Note from "@/components/Note";
import { useNote } from "@/contexts/NoteContext"
import { useSearch } from "@/contexts/SearchContext";
import { NoteDataType } from "@/models/models";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function NoteTypePage() {

    const pathname = usePathname();
    const { notes, category } = useNote();
    const { content } = useSearch();
    const [notesPage, setNotesPage] = useState<NoteDataType[]>([])

    useEffect(() => {
        const index = pathname.toString().split('/')[3];
        console.log("Index: ", index)

        const tmp: NoteDataType[] = []
        for (const data of notes) {
            if (category[Number(index)] === data.note.type && !data.action.deleted) {
                if (content.length===0) tmp.push(data);
                else if (data.note.title.toLocaleLowerCase().includes(content) || data.note.content.toLocaleLowerCase().includes(content)) {
                    tmp.push(data);
                }
            }
        }
        setNotesPage(tmp)
    }, [notes, content])

    return (
        <Note notes={notesPage} />
    )
}
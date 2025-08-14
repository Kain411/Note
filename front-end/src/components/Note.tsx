'use client';

import Image from "next/image";
import styles from "../styles/Note.module.css"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation";
import { useNote } from "@/contexts/NoteContext";
import { EmailType, NoteDataType, ShareSendType } from "@/models/models";
import { useUser } from "@/contexts/UserContext";
import { sendEmail } from "@/services/EmailService";
import { postNewShare } from '@/services/ShareService';

function NoteComponent({note, checked, onToggle} : {
    note: any,
    checked: boolean,
    onToggle: () => void
}) {

    const pathname = usePathname();
    const router = useRouter();
    const [send, setSend] = useState<boolean>(false);
    const [emailReceive, setEmailReceive] = useState<string>('')
    const { currentUser } = useUser();
    const { setCurrentNote, setCurrentNoteShare, handlePutNoteByID } = useNote();

    const handleNavigate = (e: React.MouseEvent): void => {
        const target = e.target as HTMLElement;
        if (target.closest("button")) return;
        
        if (pathname.split('/')[2]!=="share") {
            setCurrentNote(note)
            router.push(`/notes/${note.note._id}`);
        }
        else {
            setCurrentNoteShare(note)
            router.push(`/notes/share/${note.note._id}`)
        }
    }

    const handleImportant = async (event: React.MouseEvent) => {
        event.stopPropagation();
        if (!currentUser) return;
        const tmp: NoteDataType = {
            note: {...note.note},
            action: {
                ...note.action,
                important: !note.action.important
            }
        }

        const result = await handlePutNoteByID(currentUser._id, tmp);
        alert(result.message);
    }

    const handleDelete = async (event: React.MouseEvent) => {
        event.stopPropagation();
        if (!currentUser) return;
        const tmp: NoteDataType = {
            note: {...note.note},
            action: {
                ...note.action,
                deleted: !note.action.deleted
            }
        }
        const result = await handlePutNoteByID(currentUser._id, tmp);
        alert(result.message)
    }

    const handleSendApp = async () => {
        if (!currentUser) return;

        const data: ShareSendType = {
            userSendID: currentUser?._id,
            userReceiveID: emailReceive,
            note: note.note
        }

        const result = await postNewShare(data);
        alert(result.message)

        if (result.success) {
            setSend(false)
            setEmailReceive('')
        }
    }

    const handleSendEmail = async () => {
    
        if (!currentUser) {
            alert("Lỗi xác định người dùng")
            return;
        }

        const data: EmailType = {
            username: currentUser?.username,
            from: currentUser?.email,
            to: emailReceive,
            title: note.note.title,
            content: note.note.content,
            htmlContent: note.note.htmlContent
        }

        const result = await sendEmail(data);
        alert(result.message);

        if (result.success) {
            setSend(false)
            setEmailReceive('')
        }
    }

    return (
        <div 
            onClick={handleNavigate}
            className={`btn row between ${styles.note_component_container}`}
        >
            <div className="row">
                <input 
                    type="checkbox" 
                    checked={checked}
                    onChange={onToggle} 
                    onClick={(e) => e.stopPropagation()}
                    className={styles.note_component_checkbox}
                />
                <div className={styles.note_component_main}>
                    <b className={styles.note_component_title}>{note.note.title}</b>
                    <i className={styles.note_component_time}>({note.action.createdAt})</i> -
                    <span className={styles.note_compent_content}>{note.note.content}</span>
                </div>
            </div>
            <div className="row">
                {
                    pathname.split('/')[2]!=="share" &&
                    <button 
                        className={`btn row between ${styles.note_component_tool}`} 
                        onClick={(e) => handleImportant(e)}
                    >
                        <Image
                            src={note.action.important ? "/assets/icon_stared.png" : "/assets/icon_star.png"}
                            alt="Icon Star"
                            width={15}
                            height={15}
                            className={styles.note_component_icon}
                        />
                    </button>
                }
                {
                    pathname.split('/')[2]!=="share" &&
                     <button 
                        className={`btn row between ${styles.note_component_tool}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setSend(prev => !prev)
                        }}
                    >
                        <Image
                            src="/assets/icon_share.png"
                            alt="Icon Share"
                            width={15}
                            height={15}
                            className={styles.note_component_icon}
                        />
                    </button>
                }
                <button 
                    className={`btn row between ${styles.note_component_tool}`}
                    onClick={(e) => handleDelete(e)}
                >
                    <Image
                        src={note.action.deleted ? "/assets/icon_restore.png" : "/assets/icon_delete.png"}
                        alt="Icon Delete"
                        width={15}
                        height={15}
                        className={styles.note_component_icon}
                    />
                </button>
            </div>

            {
                send && 
                <div className={styles.note_send_container}>
                    <div className={styles.note_send_main}>
                        <h3>Chia sẻ</h3>
                        <input 
                            type="text" 
                            value={emailReceive}
                            placeholder="Email người nhận" 
                            onChange={(e) => setEmailReceive(e.target.value)}
                            className={styles.note_send_input}
                            onClick={(e) => e.stopPropagation()}
                        />

                        <div className="row around">
                            <button 
                                onClick={handleSendApp}
                                className={`btn ${styles.note_send_tool}`}
                            > Qua app
                            </button>
                            <button 
                                onClick={handleSendEmail}
                                className={`btn row ${styles.note_send_tool}`}
                            > Qua email
                            </button>
                        </div>

                        <button
                            onClick={() => {
                                setSend(false)
                                setEmailReceive('')
                            }}
                            className={`btn row ${styles.note_send_cancel}`}
                        >
                            <Image
                                src="/assets/icon_close.png"
                                alt="Icon delete"
                                width={13}
                                height={13}
                            />
                        </button>
                    </div>
                </div>
            }
        </div>
    )
}

export default function Note({notes}: {notes: NoteDataType[]}) {

    const { currentUser } = useUser();
    const { handlePutNoteByID, handleDeleteNoteByID } = useNote();
    const [checkedAll, setCheckedAll] = useState<boolean>(false)
    const [checkedList, setCheckedList] = useState<boolean[]>([])

    useEffect(() => {
        setCheckedList(Array(notes.length).fill(false))
    }, [notes.length])

    useEffect(() => {
        setCheckedList(Array(notes.length).fill(checkedAll))
    }, [checkedAll])

    const toggleCheck = (index: number): void => {
        setCheckedList(prev => {
            const newList = [...prev]
            newList[index] = !newList[index]
            return newList
        })
    }

    const handleDeleteNotes = async () => {
        if (!currentUser) return;
        for (let i = 0; i < notes.length; i++) {
            if (checkedList[i] && !notes[i].action.deleted) {
                const tmp: NoteDataType = {
                    note: {...notes[i].note},
                    action: {
                        ...notes[i].action,
                        deleted: !notes[i].action.deleted
                    }
                }
                await handlePutNoteByID(currentUser?._id, tmp);
            }
            else if (checkedList[i] && notes[i].action.deleted) {
                await handleDeleteNoteByID(currentUser._id, notes[i]);
            }
        }
    }

    return (
        <div className={styles.note_container}>
            <div className={`row ${styles.note_header}`}>
                <input 
                    type="checkbox" 
                    checked={checkedAll}
                    onChange={() => setCheckedAll(prev => !prev)}
                    className={styles.note_header_checkbox}
                /> 

                <button 
                    onClick={handleDeleteNotes}
                    className={`btn row ${styles.note_header_delete}`}
                >
                    <Image 
                        src="/assets/icon_delete.png"
                        alt="Icon Delete"
                        width={18}
                        height={18}
                    />
                    <span className={styles.note_header_delete_content}>Xóa ghi chú</span>
                </button>
            </div>
            {
                notes.map((note, index) => (
                    <NoteComponent
                        key={index}
                        note={note}
                        checked={checkedList[index] ?? false}
                        onToggle={() => toggleCheck(index)}
                    />
                ))
            }
        </div>
    )
}
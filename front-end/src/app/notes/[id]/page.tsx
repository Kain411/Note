'use client';

import styles from "./note-details.module.css";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useNote } from "@/contexts/NoteContext";
import { EmailType, NoteDataType, ShareSendType } from "@/models/models";
import { useState } from "react";
import { useUser } from "@/contexts/UserContext";
import { sendEmail } from "@/services/EmailService";
import Link from "next/link";
import { postNewShare } from "@/services/ShareService";

export default function NoteDetails() {

    const router = useRouter();
    const pathname = usePathname();

    const { currentUser } = useUser();
    const { currentNote, handlePutNoteByID } = useNote();
    const [send, setSend] = useState<boolean>(false);
    const [emailReceive, setEmailReceive] = useState<string>('')

    if (!currentNote) {
        return (
            <div className={styles.note_container}>
                <p>Loading...</p>
            </div>
        )
    }

    const handleImportant = async () => {
        if (!currentUser) return;
        const tmp: NoteDataType = {
            note: {...currentNote.note},
            action: {
                ...currentNote.action,
                important: !currentNote.action.important
            }
        }
        const result = await handlePutNoteByID(currentUser._id, tmp);
        alert(result.message)
    }

    const handleDelete = async () => {
        if (!currentUser) return;
        const tmp: NoteDataType = {
            note: {...currentNote.note},
            action: {
                ...currentNote.action,
                deleted: !currentNote.action.deleted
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
            note: currentNote.note
        }

        console.log(data)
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
            title: currentNote.note.title,
            content: currentNote.note.content,
            htmlContent: currentNote.note.htmlContent
        }

        const result = await sendEmail(data);
        alert(result.message);

        if (result.success) {
            setSend(false)
            setEmailReceive('')
        }
    }

    return (
        <div className={styles.note_container}>
            <div className={`row between ${styles.note_header}`}>
                <div className="row">
                    <button className={`btn row ${styles.note_goback}`} onClick={() => router.back()}>
                        <Image
                            src="/assets/icon_arrow.png"
                            alt="Go back"
                            width={15}
                            height={15}
                            className={styles.note_icon_goback}
                        />
                    </button>
                    <p className={styles.note_title}>{currentNote?.note.title}</p>
                    <p className={styles.note_time}>({currentNote?.action.createdAt})</p>
                    <p className={styles.note_time} style={{ marginLeft: '5px', marginRight: '5px' }}>-</p>
                    <p className={styles.note_time}>[{currentNote?.note.type}]</p>
                </div>
                <div className="row">
                    {
                        pathname.split('/')[2]!=="share" && 
                        <button 
                            className={`btn ${styles.note_tool}`}
                            onClick={handleImportant}
                        >
                            <Image
                                src={currentNote?.action.important ? "/assets/icon_stared.png" : "/assets/icon_star.png"}
                                alt="Icon Star"
                                width={15}
                                height={15}
                                className={styles.note_icon_tool}
                            />
                        </button>
                    }
                    {
                        pathname.split('/')[2]!=="share" && 
                        <button 
                            className={`btn ${styles.note_tool}`}
                            onClick={() => setSend(prev => !prev)}
                        >
                            <Image
                                src="/assets/icon_share.png"
                                alt="Icon Share"
                                width={15}
                                height={15}
                                className={styles.note_icon_tool}
                            />
                        </button>
                    }
                    <button 
                        className={`btn ${styles.note_tool}`}
                        onClick={handleDelete}
                    >
                        <Image
                            src={currentNote.action.deleted ? "/assets/icon_restore.png" : "/assets/icon_delete.png"}
                            alt="Icon Delete"
                            width={15}
                            height={15}
                            className={styles.note_icon_tool}
                        />
                    </button>
                </div>
            </div>

            <div className="row between y0">
                <div 
                    className={styles.note_details}
                    dangerouslySetInnerHTML={{ __html: currentNote?.note.htmlContent}}
                />
                <Link href={`/notes/${currentNote.note._id}/edit`} className="link">
                    <div 
                        className={`btn row ${styles.note_details_tool}`}
                    >
                        Chỉnh sửa
                    </div>
                </Link>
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
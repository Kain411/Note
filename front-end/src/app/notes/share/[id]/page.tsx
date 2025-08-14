'use client';

import styles from "../../[id]/note-details.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useNote } from "@/contexts/NoteContext";
import { NoteDataType } from "@/models/models";
import { useUser } from "@/contexts/UserContext";

export default function NoteDetails() {

    const router = useRouter();
    const { currentUser } = useUser();
    const { currentNoteShare } = useNote();

    if (!currentNoteShare) {
        return (
            <div className={styles.note_container}>
                <p>Loading...</p>
            </div>
        )
    }

    console.log(currentNoteShare)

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
                    <p className={styles.note_title}>{currentNoteShare?.note.title}</p>
                    <p className={styles.note_time}>({currentNoteShare?.action.createdAt})</p>
                    <p className={styles.note_time} style={{ marginLeft: '5px', marginRight: '5px' }}>-</p>
                    <p className={styles.note_time}>[{currentNoteShare?.note.type}]</p>
                </div>
                <div className="row">
                    <button 
                        className={`btn ${styles.note_tool}`}
                        // onClick={handleDelete}
                    >
                        <Image
                            src={currentNoteShare.action.deleted ? "/assets/icon_restore.png" : "/assets/icon_delete.png"}
                            alt="Icon Delete"
                            width={15}
                            height={15}
                            className={styles.note_icon_tool}
                        />
                    </button>
                </div>
            </div>

            <div className={styles.note_user_info}>
                <div 
                    className={styles.note_details}
                    dangerouslySetInnerHTML={{ __html: currentNoteShare?.note.htmlContent}}
                />
                <div className={styles.note_user_share}>
                    <div className="row">
                        <Image
                            src={currentNoteShare?.user.avatar || "/assets/asa.jpg"}
                            alt="Avatar user send note"
                            width={35}
                            height={35}
                            className={styles.note_user_avatar}
                        />
                        {currentNoteShare?.user.username}
                    </div>
                    <div className={styles.note_user_email}>{currentNoteShare?.user.email}</div>
                </div>
            </div>
        </div>
    )
}
'use client';

import Image from "next/image";
import styles from "./note-edit.module.css";
import { useEffect, useRef, useState } from 'react';
import { useUser } from "@/contexts/UserContext";
import { useNote } from "@/contexts/NoteContext";
import { NoteDataType } from "@/models/models";
import { useRouter } from "next/navigation";

export default function NoteEdit() {

    const router = useRouter();
    const { currentUser } = useUser();
    const { currentNote, handlePutNoteByID } = useNote();

    const editorRef = useRef<HTMLDivElement>(null);
    const [title, setTitle] = useState<string>("");
    const [typed, setTyped] = useState<string>("");
    const [otherTyped, setOtherTyped] = useState<string>("Khác")

    const listType = ["Thường", "Công việc", "Cá nhân", "Gia đình"];

    useEffect(() => {
        if (!currentNote) return;

        setTitle(currentNote.note.title)

        if (listType.includes(currentNote.note.type)) {
            setTyped(currentNote.note.type)
        }
        else {
            setTyped("Khác")
            setOtherTyped(currentNote.note.type)
        }
        
        if (editorRef.current && currentNote.note.htmlContent) {
            editorRef.current.innerHTML = currentNote.note.htmlContent;
        }

    }, [currentNote]) 


    const handleTitle = (event: React.ChangeEvent<HTMLInputElement>): void => {
        let content = event.target.value
        content = content.replaceAll("  ", " ")
        content = content.slice(0,1).toLocaleUpperCase() + content.slice(1).toLocaleLowerCase()
        setTitle(content)
    }

    const handleEdit = (key: string) => document.execCommand(key);
    const handleEditFontSize = (size: string) => document.execCommand('fontsize', false, size);

    const handleSubmit = async () => {

        if (!currentNote) {
            alert("Lỗi không nhận được ghi chú")
            return;
        }

        if (title.length===0) {
            alert("Bạn chưa nhập tiêu đề")
            return;
        }

        if (!currentUser) {
            alert("Lỗi thông tin người dùng")
            return;
        }

        let type = typed
        if (typed==="Khác") type = otherTyped

        const new_note: NoteDataType = {
            note: {
                _id: currentNote?.note._id,
                userID: currentUser?._id,
                title: title,
                type: type,
                content: editorRef.current?.innerText || '',
                htmlContent: editorRef.current?.innerHTML || '',
            },
            action: {...currentNote?.action}
        }

        console.log(new_note)
        const result = await handlePutNoteByID(currentUser?._id, new_note);
        alert(result.message)
        if (result.success) router.back();
    }

    return (
        <div className={styles.note_new_container}>
            <div className={styles.note_new_info}>
                <div className="row between">
                    <input 
                        type="text"
                        value={title}
                        placeholder="Tiêu đề"
                        onChange={handleTitle}
                        className={styles.note_new_title}
                    />
                    <div>
                        {
                            typed==="Khác" && 
                            <input
                                type="text"
                                value={otherTyped}
                                onChange={(e) => setOtherTyped(e.target.value)} 
                                placeholder="Nhập danh mục"
                                className={styles.input_type_other}
                            />
                                
                        }
                        <select value={typed} onChange={(e) => setTyped(e.target.value)} className={styles.note_new_select}>
                            <option value="Thường">Thường</option>
                            <option value="Công việc">Công việc</option>
                            <option value="Cá nhân">Cá nhân</option>
                            <option value="Gia đình">Gia đình</option>
                            <option value="Khác">Khác</option>
                        </select>
                    </div>
                </div>

                <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                className={styles.note_new_content}
            >Ghi chú của bạn</div>
            </div>
            
            <div className={styles.note_new_tool}>

                <select
                    defaultValue="3"
                    onChange={(e) => handleEditFontSize(e.target.value)}
                    className={styles.note_new_fontsize_select}
                >
                    <option value="1">1 - Rất nhỏ</option>
                    <option value="2">2 - Nhỏ</option>
                    <option value="3">3 - Mặc định</option>
                    <option value="4">4 - Lớn</option>
                    <option value="5">5 - Rất lớn</option>
                    <option value="6">6 - Cực đại</option>
                    <option value="7">7 - Siêu lớn</option>
                </select>

                <hr className={styles.hr} />

                <div className={`row ${styles.note_new_edit}`}>
                    <button 
                        onClick={() => handleEdit("bold")}
                        className={styles.note_new_style}
                    ><b>B</b>
                    </button>

                    <button 
                        onClick={() => handleEdit("italic")}
                        className={styles.note_new_style}
                    ><i>I</i>
                    </button>

                    <button 
                        onClick={() => handleEdit("underline")}
                        className={styles.note_new_style}
                    ><u>U</u>
                    </button>

                    <button 
                        onClick={() => handleEdit("strikethrough")}
                        className={styles.note_new_style}
                    ><s>A</s>
                    </button>
                </div>

                <hr className={styles.hr} />

                <div className={`row ${styles.note_new_edit}`}>
                    <button 
                        onClick={() => handleEdit("justifyLeft")}
                        className={styles.note_new_style}
                    >
                        <Image
                            src="/assets/icon_left_align.png"
                            alt="Icon Left Align"
                            width={12}
                            height={12}
                        />
                    </button>

                    <button 
                        onClick={() => handleEdit("justifyCenter")}
                        className={styles.note_new_style}
                    >
                        <Image
                            src="/assets/icon_center_align.png"
                            alt="Icon Center Align"
                            width={12}
                            height={12}
                        />
                    </button>

                    <button 
                        onClick={() => handleEdit("justifyRight")}
                        className={styles.note_new_style}
                    >
                        <Image
                            src="/assets/icon_right_align.png"
                            alt="Icon Right Align"
                            width={12}
                            height={12}
                        />
                    </button>

                    <button 
                        onClick={() => handleEdit("justifyFull")}
                        className={styles.note_new_style}
                    >
                        <Image
                            src="/assets/icon_justification.png"
                            alt="Icon Justification Align"
                            width={12}
                            height={12}
                        />
                    </button>
                </div>

                <hr className={styles.hr_submit} />

                <button 
                    onClick={handleSubmit}
                    className={`btn ${styles.note_new_submit}`}
                >Cập nhật</button>

            </div>
        </div>
    )
}
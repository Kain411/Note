'use client';

import styles from "../styles/NavBar.module.css";
import Image from "next/image";
import { useEffect, useState } from 'react';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import { useNote } from "@/contexts/NoteContext";

export default function NavBar() {

    const pathname = usePathname();
    const { currentUser } = useUser();
    const { category, handleGetNotesByUserID } = useNote();

    const [select, setSelect] = useState<string>("all");
    const [choose, setChoose] = useState<number>(-1);
    const [display, setDisplay] = useState<boolean>(false)

    const handleType = (): void => {
        setDisplay(prev => !prev)
        setSelect("type")
        setChoose(0)
    }

    const isActive = (key: string) => select===key ? styles.active : "";
    const isType = (index: number) => choose===index ? styles.active_choose : "";

    useEffect(() => {
        if (pathname=="/notes") setSelect("all");
        else if (pathname=="/notes/mark") {
            setSelect("mark");
            setChoose(0);
            return;
        }
        else {
            setSelect(pathname.split('/')[2]);
        }
        setChoose(-1);
    }, [pathname])

    useEffect(() => {
        const getNotes = async () => {
            if (currentUser) {
                await handleGetNotesByUserID(currentUser._id)
            }
        }
        getNotes();
    }, [currentUser])

    return (
        <div className={styles.navBar_container}>
            <Link href={"/notes/new-note"} className="link">
                <button
                    className={`btn row ${styles.navBar_create_note} ${isActive("new")}`}
                >
                    <Image
                        src="/assets/icon_addition.png"
                        alt="Icon Addition"
                        width={20}
                        height={20}
                        style={{ objectFit: 'contain' }}
                    />
                    <p className={styles.navBar_create_content}>Ghi chú mới</p>
                </button>
            </Link>

            <nav style={{ marginTop: '30px'}}>
                <Link href={"/notes"} className="link">
                    <button 
                        className={`btn ${styles.navBar_type} ${isActive("all")}`}
                    >Tất cả ghi chú</button>
                </Link>

                <Link href={"/notes/share"} className="link">
                    <button 
                        className={`btn ${styles.navBar_type} ${isActive("share")}`}
                    >Ghi chú được chia sẻ</button>
                </Link>

                <Link href={"/notes/important"} className="link">
                    <button 
                        className={`btn ${styles.navBar_type} ${isActive("important")}`}
                    >Ghi chú quan trọng</button>
                </Link>

                <div className={`row ${styles.navBar_type_type}`}>
                    <Image
                        src="/assets/icon_arrow.png"
                        alt="Icon Arrow"
                        width={10}
                        height={10}
                        className={`${styles.icon_arrow} ${display ? styles.rotate : ''}`}
                    />
                    <button 
                        className={`btn ${styles.navBar_type} ${isActive("type")}`}
                        onClick={handleType}
                    >Ghi chú theo loại</button>
                </div>


                <div className={styles.block}>
                    {
                        display &&
                        category.map((item, index) => {
                            return (
                                <Link
                                    key={index}
                                    href={`/notes/type/${index}`}
                                    className="link"
                                    onClick={() => {
                                        setChoose(index)
                                        setSelect("type")
                                    }}
                                >
                                    <div 
                                        className={`btn ${styles.navBar_type} ${styles.navBar_type_details} ${isType(index)}`}
                                    >{item}</div>
                                </Link>
                            )
                        })
                    }
                </div>

                <Link href={"/notes/deleted"} className="link"> 
                    <button 
                        className={`btn ${styles.navBar_type} ${isActive("deleted")}`}
                    >Ghi chú đã xóa</button>
                </Link>
            </nav>
        </div>
    )
}
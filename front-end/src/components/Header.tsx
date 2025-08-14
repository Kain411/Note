'use client';

import { useUser } from "@/contexts/UserContext";
import styles from "../styles/Header.module.css";
import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearch } from "@/contexts/SearchContext";

export default function Header() {

    const { handleSearch } = useSearch();
    const { currentUser, handleGetMe } = useUser();
    const [content, setContent] = useState<string>('')

    useEffect(() => {
        const getUser = async () => {
            await handleGetMe();
        }
        getUser();
    }, [])

    const search = (content: string): void => {
        setContent(content);
        handleSearch(content);
    }

    return (
        <header className={`${styles.header_container} row`}>
            <div className="row">
                <Image 
                    src="/assets/icon_note.png"
                    alt="Logo"
                    width={35}
                    height={35}
                    style={{ objectFit: 'contain', marginRight: 20 }}
                />
                <h1>My Notes</h1>
            </div>
            <div className="search_container row">
                <input 
                    type="text" 
                    value={content}
                    onChange={(e) => search(e.target.value)}
                    placeholder="Tìm kiếm..." 
                    className="search_input"
                />
                <button
                    onClick={() => handleSearch(content)} 
                    className="btn search_button"
                >
                    <Image 
                        src="/assets/icon_search.png"
                        alt="Icon Search"
                        width={20}
                        height={20}
                        className="icon_search"
                    />
                </button>
            </div>
            <Link href={"/profile"} className="link">
                <div 
                    className={`btn row ${styles.header_user}`}
                >
                    <p className={styles.header_user_username}>{currentUser?.username}</p>
                    <div className={styles.header_user_button}>
                        <Image
                            src={currentUser?.avatar || "/asset/asa.jpg"}
                            alt="Avatar User"
                            width={32}
                            height={32}
                            className={styles.header_user_avatar}
                        />
                    </div>
                </div>
            </Link>
        </header>
    )
}
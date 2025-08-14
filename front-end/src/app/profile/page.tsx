'use client';

import { useUser } from '@/contexts/UserContext';
import styles from './profile.module.css';
import { JSX, useEffect, useState } from 'react';
import Image from 'next/image';
import Select from 'react-select';
import { UserType } from '@/models/models';
import { useRouter } from 'next/navigation';

function ProfileInfo({ currentUser, setChangeAvt }: 
{  
    currentUser: UserType 
    setChangeAvt: (change: boolean) => void
}) {

    const isUpdate = (check: boolean) => check ? styles.unUpdate : "";

    const profileForm = (key: keyof UserType): JSX.Element => {
        return (
            <div className={`row ${styles.profile_info_me} ${isUpdate(currentUser?.[key]==null)}`}>
                <Image
                    src={`/assets/icon_${key}.png`}
                    alt={`Icon ${key}`}
                    width={18}
                    height={18}
                    className={styles.profile_info_icon}
                />
                {currentUser?.[key]==null ? "Chưa cập nhật" : currentUser?.[key]}
                {
                    key==="username" &&
                    <Image
                        src={currentUser?.gender==="Nam" ? "/assets/icon_boy.png" : "/assets/icon_girl.png"}
                        alt="Icon username"
                        width={10}
                        height={10}
                        className={styles.profile_info_icon_gender}
                    />
                }
            </div>
        )
    } 

    return (
        <div className={styles.profile_info}>
            <button 
                onClick={() => setChangeAvt(true)}
                className={`btn ${styles.profile_change_avatar}`}
            >
                <Image  
                    src={currentUser?.avatar || "/assets/asa.jpg"}
                    alt="Avatar user"
                    width={80}
                    height={80}
                    className={styles.profile_avatar}
                />
            </button>
            <button 
                onClick={() => setChangeAvt(true)}
                className={`btn ${styles.profile_button_change_avatar}`}
            >Thay ảnh đại diện</button>

            {profileForm("username")}
            {profileForm("dob")}
            {profileForm("email")}
            {profileForm("tel")}
            {profileForm("location")}
        </div>
    )
}

function ProfileChange({ currentUser, changeAvt, setChangeAvt }: 
{ 
    currentUser: UserType 
    changeAvt: boolean
    setChangeAvt: (change: boolean) => void
}) {

    const { handleUpdateUser } = useUser();
    const currentYear = new Date().getFullYear();
    const [user, setUser] = useState<UserType>(currentUser)
    const [dob, setDob] = useState<{ day: string, month: string, year: string}>
    ({
        day: user.dob.split('/')[0], month: user.dob.split('/')[1], year: user.dob.split('/')[2]
    })

    const handleChange = (key: string, value: any) => {

        if (key==="day") {
            value = value.toString().padStart(2, '0') + "/" + user.dob.split('/')[1] + "/" + user.dob.split('/')[2];
            key = "dob"
        }
        else if (key==="month") {
            value = user.dob.split('/')[0] + "/" + value.toString().padStart(2, '0') + "/" + user.dob.split('/')[2];
            key = "dob"
        }
        else if (key==="year") {
            value = user.dob.split('/')[0] + "/" + user.dob.split('/')[1] + "/" + value.toString().padStart(2, '0');
            key = "dob"
        }

        setUser(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const profileForm = (key: string, attr: keyof UserType): JSX.Element => {
        return (
            <div className={styles.profile_change_tool}>
                <div className={styles.profile_change_name}>{key}:</div>
                <input
                    type='text'
                    value={user[attr] || ""}
                    onChange={(e) => handleChange(attr, e.target.value)}
                    placeholder={key==="Email" ? currentUser?.email : key}
                    className={styles.profile_change_form}
                    readOnly={false}
                />
            </div>
        )
    }

    const optionsDay = Array.from({ length: 32 }, (_, i) => {
        return { value: i, label: i.toString().padStart(2, '0') }
    })
    const optionsMonth = Array.from({ length: 13 }, (_, i) => {
        return { value: i, label: i.toString().padStart(2, '0') }
    })
    const optionsYear = Array.from({ length: currentYear - 1990 + 1 }, (_, i) => {
        const year = 1990 + i;
        return { value: year, label: year.toString() };
    });

    const handleSubmit = async () => {
        const result = await handleUpdateUser(user);

        alert(result.message);

    }
    
    return (
        <div className={styles.profile_change_info}>
            {
                changeAvt &&
                <div className={`row ${styles.profile_change_avatar_form}`}>
                    <input 
                        type='text'
                        placeholder='Link ảnh'
                        className={styles.profile_change_avatar_input}
                        onChange={(e) => handleChange("avatar", e.target.value)}
                    />

                    <button
                    onClick={() => setChangeAvt(false)}
                        className={`btn row ${styles.profile_change_avatar_close}`}
                    >
                        <Image
                            src="/assets/icon_close.png"
                            alt='Icon close'
                            width={12}
                            height={12}
                        />
                    </button>
                </div>
            }
            <div className='row between'>
                <div style={{ flex: 1 }}>
                    <div className={styles.profile_change_name}>Tên người dùng:</div>
                    <input
                        type='text'
                        value={user.username}
                        onChange={(e) => handleChange("username", e.target.value)}
                        placeholder='Tên người dùng'
                        className={styles.profile_change_form}
                    />
                </div>
                <div style={{ marginLeft: '50px' }}>
                    <div className={styles.profile_change_name}>Giới tính:</div>
                    <div className={`row between ${styles.profile_change_gender_tool}`}>
                        <button
                            onClick={() => handleChange("gender", "Nam")}
                            className={`btn row ${styles.profile_change_gender} ${user.gender==="Nam" ? styles.profile_choose_gender : ""}`}
                        >Nam</button>
                        <button
                            onClick={() => handleChange("gender", "Nữ")}
                            className={`btn row ${styles.profile_change_gender} ${user.gender==="Nữ" ? styles.profile_choose_gender : ""}`}
                        >Nữ</button>
                    </div>
                </div>
            </div>

            <div className={styles.profile_change_tool}>
                <div className={styles.profile_change_name}>Ngày sinh:</div>
                <div className='row'>
                    <Select
                        options={optionsDay}
                        placeholder="Ngày sinh"
                        maxMenuHeight={140}
                        onChange={(selected) => handleChange("day", selected?.value)}
                        styles={{
                            control: (base) => ({
                                ...base,
                                height: 30,
                                borderRadius: 10,
                                marginRight: 5
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                            }),
                        }}
                    />
                    /
                    <Select
                        options={optionsMonth}
                        placeholder="Tháng sinh"
                        maxMenuHeight={140}
                        onChange={(selected) => handleChange("month", selected?.value)}
                        styles={{
                            control: (base) => ({
                                ...base,
                                height: 30,
                                borderRadius: 10,
                                marginLeft: 5,
                                marginRight: 5
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                            }),
                        }}
                    />
                    /
                    <Select
                        options={optionsYear}
                        placeholder="Năm sinh"
                        maxMenuHeight={140}
                        onChange={(selected) => handleChange("year", selected?.value)}
                        styles={{
                            control: (base) => ({
                                ...base,
                                height: 30,
                                borderRadius: 10,
                                marginLeft: 5,
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                            }),
                        }}
                    />
                </div>
            </div>

            {profileForm("Email", "email")}
            {profileForm("Số điện thoại", "tel")}
            {profileForm("Địa chỉ", "location")}
            <button
                onClick={handleSubmit}
                className={`btn row ${styles.profile_change_submit}`}
            >Cập nhật</button>
        </div>
    )
}

export default function ProfilePage() {

    const router = useRouter();

    const { currentUser, setCurrentUser, handleGetMe } = useUser();
    const [changeAvt, setChangeAvt] = useState<boolean>(false);

    useEffect(() => {
        const getUser = async () => {
            await handleGetMe();
        }
        getUser();
    }, [])

    const handleLogout = (): void => {
        localStorage.removeItem('token');
        router.push('/');
        setCurrentUser(undefined)
    }

    return (
        <div className={styles.profile_container}>
            <div className={`row ${styles.profile_header}`}>
                <button 
                    onClick={() => router.back()}
                    className={`btn row ${styles.profile_goback}`}
                >
                    <Image
                        src="/assets/icon_arrow.png"
                        alt='Icon goback'
                        width={15}
                        height={15}
                        className={styles.profile_icon_gobak}
                    />
                </button>
                Hồ sơ cá nhân
            </div>
            
            <div className={styles.profile_main}>
                {
                    currentUser && 
                    <div>
                        <ProfileInfo currentUser={currentUser} setChangeAvt={setChangeAvt} />
                        <button 
                            onClick={handleLogout}
                            className={`btn row ${styles.btn_logout}`}
                        >
                            Đăng xuất
                        </button>
                    </div>
                }
                {
                    currentUser && <ProfileChange currentUser={currentUser} changeAvt={changeAvt} setChangeAvt={setChangeAvt} />
                }
            </div>
        </div>
    )
}
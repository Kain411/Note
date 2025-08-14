'use client';

import styles from './sign-up/auth.module.css';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Auth {
    email: string
    password: string
}

export default function AppLayout() {

    const router = useRouter();
    const { handleLogin } = useAuth();

    const [data, setData] = useState<Auth>({
        email: '',
        password: ''
    })

    const handleChange = (key: string, event: React.ChangeEvent<HTMLInputElement>): void => {
        setData(prev => ({
            ...prev,
            [key]: event.target.value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await handleLogin(data);
        if (result.success) router.push('/notes');
        alert(result.message)
    }

    return (
        <form onSubmit={handleSubmit} className={styles.auth_container}>
            <div className={styles.auth_main}>
                <div className={styles.auth_title}>Đăng nhập</div>

                <label htmlFor='email' className={styles.auth_content}>Email:</label>
                <input 
                    type='text' 
                    id='email'
                    name='email'
                    value={data.email}
                    placeholder='Nhập email...'
                    className={styles.auth_input} 
                    onChange={(e) => handleChange('email', e)}
                />

                <label htmlFor='password' className={styles.auth_content}>Mật khẩu:</label>
                <input 
                    type='password' 
                    id='password'
                    name='password'
                    value={data.password}
                    placeholder='Nhập mật khẩu...'
                    className={styles.auth_input} 
                    onChange={(e) => handleChange('password', e)}
                />

                <button type="submit" className={`btn row ${styles.auth_submit}`}>
                    Đăng nhập
                </button>

                <div className={`row ${styles.auth_change_form}`}>
                  Bạn chưa có tài khoản?
                    <div 
                        onClick={() => router.push('/sign-up')}
                        className={`btn ${styles.auth_change}`}
                    >Đăng ký</div> 
                </div>
                <div 
                    onClick={() => router.push('/forgot-password')}
                    className={`btn row ${styles.auth_forgot}`}
                >Quên mật khẩu</div>
            </div>
        </form>
    )
}
'use client';

import styles from './auth.module.css';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Auth {
    email: string
    password: string
    confirmPassword: string
}

export default function AppLayout() {

    const router = useRouter();
    const { handleSignup } = useAuth();

    const [data, setData] = useState<Auth>({
        email: '',
        password: '',
        confirmPassword: ''
    })

    const handleChange = (key: string, event: React.ChangeEvent<HTMLInputElement>): void => {
        setData(prev => ({
            ...prev,
            [key]: event.target.value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await handleSignup(data);
        if (result.success) router.push('/');
        alert(result.message)
    }

    console.log(data)

    return (
        <form onSubmit={handleSubmit} className={styles.auth_container}>
            <div className={styles.auth_main}>
                <div className={styles.auth_title}>Đăng ký</div>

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

                <label htmlFor='confirmPassword' className={styles.auth_content}>Nhập lại mật khẩu:</label>
                <input 
                    type='password' 
                    id='confirmPassword'
                    name='confirmPassword'
                    value={data.confirmPassword}
                    placeholder='Nhập lại mật khẩu...'
                    className={styles.auth_input} 
                    onChange={(e) => handleChange('confirmPassword', e)}
                />

                <button type="submit" className={`btn row ${styles.auth_submit}`}>
                    Đăng nhập
                </button>

                <div className={`row ${styles.auth_change_form}`}>
                  Bạn đã có tài khoản?
                    <div 
                        onClick={() => router.push('/')}
                        className={`btn ${styles.auth_change}`}
                    >Đăng nhập</div> 
                </div>
            </div>
        </form>
    )
}
'use client';

import styles from '../sign-up/auth.module.css';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';
import { getCode } from '@/services/EmailService';
import { forgotPassword } from '@/services/AuthService';

interface Auth {
    email: string
    password: string
    confirmPassword: string
}

export default function ForgotPasswordPage() {

    const router = useRouter();
    const { handleSignup } = useAuth();
    const [code, setCode] = useState<string | null>(null)
    const [codeEnter, setCodeEnter] = useState<string | null>(null)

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
        if (codeEnter===null) {
            alert("Chưa nhập mã xác nhận")
            return;
        }
        else if (code!==codeEnter) {
            alert("Sai mã xác thực")
            return;
        }
        const result = await forgotPassword(data);
        if (result.success) router.push('/');
        alert(result.message)
    }

    const handleGetCode = async () => {

        if (data.email==="") {
            alert("Vui lòng nhập email");
            return;
        }

        const result = await getCode(data.email);
        
        if (result.success) setCode(result.data);
    }

    console.log(data)

    return (
        <form onSubmit={handleSubmit} className={styles.auth_container}>
            <div className={styles.auth_main}>
                <div className={styles.auth_title}>Quên mật khẩu</div>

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

                <label htmlFor='password' className={styles.auth_content}>Mật khẩu mới:</label>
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

                <label htmlFor='code' className={styles.auth_content}>Mã xác thực:</label>
                <div className='row'>
                    <input 
                        type='text' 
                        id='code'
                        name='code'
                        onChange={(e) => setCodeEnter(e.target.value)}
                        placeholder='Nhập mã xác thực'
                        className={styles.auth_input} 
                    />
                    <button 
                        type='button'
                        onClick={handleGetCode}
                        className={`btn row ${styles.auth_code}`}
                    >
                        <Image 
                            src="/assets/icon_send.png"
                            alt='Icon send'
                            width={15}
                            height={15}
                        />
                    </button>
                </div>

                <button type="submit" className={`btn row ${styles.auth_submit}`}>
                    Xác nhận
                </button>

                <div className={`row ${styles.auth_change_form}`}>
                  Quay lại đăng nhập?
                    <div 
                        onClick={() => router.push('/')}
                        className={`btn ${styles.auth_change}`}
                    >Đăng nhập</div> 
                </div>
            </div>
        </form>
    )
}
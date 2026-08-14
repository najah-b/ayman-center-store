import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios'; // استخدام إعداد Axios الموحد

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            // استخدام API بدلاً من fetch للحفاظ على الرابط الديناميكي
            const response = await API.post('/auth/login', { email, password });
            const data = response.data;
            
            // 1. حفظ التوكن
            localStorage.setItem('token', data.token);
            
            // 2. حفظ بيانات المستخدم ودوره
            const userRole = data.role || 'user';
            localStorage.setItem('user', JSON.stringify({ 
                username: data.username, 
                role: userRole 
            }));

            // 3. التوجيه بناءً على الدور
            if (userRole === 'admin') {
                navigate('/admin');
            } else {
                navigate('/');
            }
            
        } catch (err) {
            const message = err.response?.data?.message || 'فشل تسجيل الدخول، يرجى التأكد من البيانات';
            setError(message);
        }
    };

    return (
        <div style={{
            maxWidth: '420px',
            margin: '60px auto',
            padding: '40px 32px',
            backgroundColor: 'var(--bg-card, #ffffff)',
            borderRadius: 'var(--border-radius, 16px)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
            border: '1px solid #f0f0f0',
            direction: 'rtl',
            textAlign: 'right',
            fontFamily: "'Cairo', sans-serif"
        }}>
            <h2 style={{
                textAlign: 'center',
                color: 'var(--text-dark, #1f2937)',
                fontSize: '24px',
                fontWeight: '700',
                marginBottom: '28px'
            }}>
                تسجيل الدخول - <span style={{ color: 'var(--primary-color, #dc2626)' }}>مركز أيمن</span>
            </h2>

            {error && (
                <div style={{
                    backgroundColor: '#fff5f5',
                    color: '#e53e3e',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    marginBottom: '20px',
                    textAlign: 'right',
                    border: '1px solid #fed7d7'
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: 'var(--text-dark, #1f2937)',
                        fontWeight: '600',
                        textAlign: 'right'
                    }}>
                        البريد الإلكتروني
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="example@mail.com"
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            boxSizing: 'border-box',
                            borderRadius: '10px',
                            border: '1px solid #e5e7eb',
                            outline: 'none',
                            fontSize: '14px',
                            backgroundColor: 'var(--bg-light, #f9fafb)',
                            direction: 'ltr',
                            textAlign: 'right',
                            transition: 'all 0.2s ease-in-out'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{
                        display: 'block',
                        marginBottom: '8px',
                        fontSize: '14px',
                        color: 'var(--text-dark, #1f2937)',
                        fontWeight: '600',
                        textAlign: 'right'
                    }}>
                        كلمة المرور
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            boxSizing: 'border-box',
                            borderRadius: '10px',
                            border: '1px solid #e5e7eb',
                            outline: 'none',
                            fontSize: '14px',
                            backgroundColor: 'var(--bg-light, #f9fafb)',
                            direction: 'ltr',
                            textAlign: 'right',
                            transition: 'all 0.2s ease-in-out'
                        }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '12px',
                        backgroundColor: 'var(--primary-color, #dc2626)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '16px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        boxShadow: '0 4px 14px rgba(220, 38, 38, 0.25)',
                        transition: 'background-color 0.2s ease-in-out'
                    }}
                >
                    تسجيل دخول
                </button>
            </form>

            <div style={{
                marginTop: '24px',
                paddingTop: '20px',
                borderTop: '1px solid #f3f4f6',
                textAlign: 'center',
                fontSize: '14px',
                color: 'var(--text-muted, #6b7280)'
            }}>
                ليس لديك حساب؟{' '}
                <Link
                    to="/register"
                    style={{
                        color: 'var(--primary-color, #dc2626)',
                        fontWeight: '700',
                        textDecoration: 'none'
                    }}
                >
                    إنشاء حساب جديد
                </Link>
            </div>
        </div>
    );
};

export default Login;
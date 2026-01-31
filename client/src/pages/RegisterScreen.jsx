import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useRegisterMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { FaUserPlus } from 'react-icons/fa';

const RegisterScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [register, { isLoading, error }] = useRegisterMutation();
    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [navigate, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await register({ name, email, password }).unwrap();
            dispatch(setCredentials(res));
            navigate('/');
        } catch (err) {
            alert(err?.data?.message || err.error);
        }
    };

    return (
        <div style={{ backgroundColor: '#fcfcfc', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
            <div style={{
                width: '400px',
                padding: '40px',
                backgroundColor: '#fff',
                borderRadius: '20px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#1a1a1a', marginBottom: '8px', letterSpacing: '0.5px' }}>CREATE ACCOUNT</h1>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '32px' }}>Join our premium shopping community</p>

                <form onSubmit={submitHandler} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ textAlign: 'left' }}>
                        <label style={{ fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>FULL NAME</label>
                        <input
                            type='text'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder='John Doe'
                            style={{
                                width: '100%',
                                padding: '14px 16px',
                                backgroundColor: '#f4f5f7',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '14px',
                                color: '#333',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <label style={{ fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>EMAIL ADDRESS</label>
                        <input
                            type='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='name@example.com'
                            style={{
                                width: '100%',
                                padding: '14px 16px',
                                backgroundColor: '#f4f5f7',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '14px',
                                color: '#333',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <label style={{ fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', marginBottom: '6px', display: 'block' }}>PASSWORD</label>
                        <input
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='••••••••'
                            style={{
                                width: '100%',
                                padding: '14px 16px',
                                backgroundColor: '#f4f5f7',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '14px',
                                color: '#333',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <button
                        type='submit'
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            padding: '16px',
                            backgroundColor: '#1e3a8a', // Dark blue per image
                            color: '#fff',
                            border: 'none',
                            borderRadius: '30px',
                            fontSize: '14px',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            marginTop: '10px',
                            boxShadow: '0 4px 12px rgba(30, 58, 138, 0.2)'
                        }}
                    >
                        {isLoading ? 'Creating...' : 'CREATE ACCOUNT'}
                    </button>
                </form>

                <div style={{ marginTop: '24px', fontSize: '13px', color: '#666' }}>
                    Already have an account? <Link to='/login' style={{ color: '#1e3a8a', fontWeight: '700', textDecoration: 'none' }}>Login</Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterScreen;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { removeFromWishlist } from '../slices/wishlistSlice';

const WishlistScreen = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/login');
    };

    if (!userInfo) {
        return (
            <div className='container' style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#282c3f', marginBottom: '16px' }}>PLEASE LOG IN</h2>
                <p style={{ fontSize: '16px', color: '#94969f', marginBottom: '40px' }}>Login to view items in your wishlist.</p>

                <div style={{ marginBottom: '40px' }}>
                    <FaRegHeart style={{ fontSize: '100px', color: '#eaeaec' }} />
                </div>

                <button
                    onClick={handleLogin}
                    className='btn-primary'
                    style={{
                        background: '#fff',
                        color: '#2874f0',
                        border: '1px solid #2874f0',
                        padding: '12px 60px',
                        fontSize: '16px',
                        fontWeight: '600',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        boxShadow: 'none'
                    }}
                >
                    LOGIN
                </button>
            </div>
        );
    }

    return (
        <div className='container' style={{ marginTop: '2rem' }}>
            <h1>My Wishlist</h1>
            <p>Your wishlist is currently empty.</p> {/* Placeholder for logged in state */}
            <Link to='/' className='btn btn-primary' style={{ marginTop: '1rem' }}>
                Continue Shopping
            </Link>
        </div>
    );
};

export default WishlistScreen;

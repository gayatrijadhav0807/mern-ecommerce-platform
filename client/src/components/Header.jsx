import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import { FaUser, FaHeart, FaShoppingBag, FaSearch, FaHome } from 'react-icons/fa';

const Header = () => {
    const [keyword, setKeyword] = useState('');
    const navigate = useNavigate();

    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const logoutHandler = () => {
        dispatch(logout());
    };

    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${keyword}`);
        } else {
            navigate('/');
        }
    };

    return (
        <header className='myntra-header' style={{ position: 'sticky', top: 0, zIndex: 100 }}>
            <div className='container' style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Link to='/' className='myntra-logo' style={{ letterSpacing: 'normal', fontSize: '1.5rem' }}>
                        Urban Aura
                    </Link>
                    <nav style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                        {/* Direct Links Removed */}
                    </nav>
                </div>

                <div className='myntra-search-container'>
                    <FaSearch className='myntra-search-icon' style={{ display: 'none' }} /> {/* Hide default icon, use button instead or keeping custom style */}
                    <form onSubmit={submitHandler} style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                        <FaSearch className='myntra-search-icon' />
                        <input
                            type='text'
                            name='q'
                            onChange={(e) => setKeyword(e.target.value)}
                            value={keyword}
                            placeholder='Search for products, brands and more'
                            className='myntra-search-bar'
                        />
                    </form>
                </div>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to='/' className='myntra-action-item' style={{ textDecoration: 'none', color: '#282c3f', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                        <FaHome className='myntra-action-icon' />
                        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Home</span>
                    </Link>
                    <Link to={userInfo ? '/profile' : '/login'} className='myntra-action-item' style={{ textDecoration: 'none', color: '#282c3f', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                        <FaUser className='myntra-action-icon' />
                        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>{userInfo ? userInfo.name : 'Profile'}</span>
                    </Link>
                    <Link to='/wishlist' className='myntra-action-item' style={{ textDecoration: 'none', color: '#282c3f', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                        <FaHeart className='myntra-action-icon' />
                        <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Wishlist</span>
                    </Link>
                    <Link to='/cart' className='myntra-action-item'>
                        <div style={{ position: 'relative' }}>
                            <FaShoppingBag className='myntra-action-icon' />
                            {cartItems.length > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-5px',
                                    right: '-8px',
                                    background: '#ff3f6c',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    borderRadius: '50%',
                                    padding: '2px 5px'
                                }}>
                                    {cartItems.length}
                                </span>
                            )}
                        </div>
                        <span>Bag</span>
                    </Link>
                    {userInfo && (
                        <button className='btn' onClick={logoutHandler} style={{ padding: '0.2rem 0.5rem', background: 'transparent', border: '1px solid #ccc', fontSize: '0.7rem' }}>Logout</button>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;

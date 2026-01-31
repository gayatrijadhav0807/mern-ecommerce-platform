import React from 'react';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import { FaRegHeart, FaHeart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist, removeFromWishlist } from '../slices/wishlistSlice';

const HomeScreen = () => {
    const { keyword } = useParams();
    const { data: products, isLoading, error } = useGetProductsQuery({ keyword });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { userInfo } = useSelector((state) => state.auth);
    const { wishlistItems } = useSelector((state) => state.wishlist);

    const addToWishlistHandler = (product) => {
        if (!userInfo) {
            navigate('/login');
            return;
        }
        const existItem = wishlistItems.find((x) => x.product === product._id);
        if (existItem) {
            dispatch(removeFromWishlist(product._id));
        } else {
            dispatch(addToWishlist({
                product: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                countInStock: product.countInStock,
            }));
        }
    };

    if (isLoading) return <div className='container'><h2>Loading...</h2></div>;
    if (error) return <div className='container'><h2>Error loading products</h2></div>;

    return (
        <div className='container'>
            {!keyword && <Hero />}
            {/* <h1 style={{ marginBottom: '2rem' }}>{keyword ? `Search Results for "${keyword}"` : 'Latest Products'}</h1> */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '15px', padding: '10px 0' }}>
                {products.map((product) => (
                    <div key={product._id} className='glass-card' style={{ padding: '8px', display: 'flex', flexDirection: 'column', borderRadius: '4px', border: '1px solid #eaeaec', background: '#fff', boxShadow: 'none' }}>
                        <Link to={`/product/${product._id}`} style={{ position: 'relative', display: 'block' }}>
                            <img src={product.image} alt={product.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '2px', marginBottom: '8px' }} />
                        </Link>

                        <div style={{ padding: '0 4px' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>URBAN AURA</h3>
                            <Link to={`/product/${product._id}`} style={{ fontSize: '13px', color: '#535766', marginBottom: '6px', display: 'block', textDecoration: 'none', fontWeight: '400', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {product.name}
                            </Link>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                                <span style={{ fontSize: '13px', fontWeight: '700', color: '#282c3f' }}>₹{product.price}</span>
                                <span style={{ fontSize: '11px', color: '#7e818c', textDecoration: 'line-through' }}>₹{product.price * 2}</span>
                                <span style={{ fontSize: '11px', color: '#ff905a' }}>(50% OFF)</span>
                            </div>

                            <button
                                onClick={() => addToWishlistHandler(product)}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px',
                                    padding: '6px',
                                    background: '#fff',
                                    border: '1px solid #d4d5d9',
                                    borderRadius: '4px',
                                    fontSize: '11px',
                                    fontWeight: '700',
                                    color: wishlistItems.some((x) => x.product === product._id) ? '#ff3f6c' : '#282c3f',
                                    cursor: 'pointer',
                                    textTransform: 'uppercase'
                                }}>
                                {wishlistItems.some((x) => x.product === product._id) ? <FaHeart style={{ color: '#ff3f6c' }} /> : <FaRegHeart />}
                                <span style={{ color: wishlistItems.some((x) => x.product === product._id) ? '#ff3f6c' : '#282c3f' }}>
                                    {wishlistItems.some((x) => x.product === product._id) ? 'Wishlisted' : 'Wishlist'}
                                </span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeScreen;

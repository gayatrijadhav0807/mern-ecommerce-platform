import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import { addToWishlist } from '../slices/wishlistSlice';
import { FaStar, FaShoppingBag, FaHeart } from 'react-icons/fa';

const ProductScreen = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [qty, setQty] = useState(1);

    const { cartItems } = useSelector((state) => state.cart);
    const { wishlistItems } = useSelector((state) => state.wishlist);

    const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

    const addToCartHandler = () => {
        dispatch(addToCart({
            product: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
            qty
        }));
        navigate('/cart');
    };

    const addToWishlistHandler = () => {
        dispatch(addToWishlist({
            product: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
        }));
        navigate('/wishlist');
    };

    if (isLoading) return <div className='container'><h2>Loading...</h2></div>;
    if (error) return <div className='container'><h2>Error loading product</h2></div>;

    return (
        <div className='container' style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start', maxWidth: '1200px', margin: '0 auto' }}>
                {/* Left Side - Image Grid */}
                <div style={{ flex: '1.5', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div style={{ height: '450px', overflow: 'hidden', cursor: 'pointer' }}>
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ height: '450px', overflow: 'hidden', cursor: 'pointer' }}>
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    {/* Mocking extra images for the grid effect */}
                </div>

                {/* Right Side - Details */}
                <div style={{ flex: '1', padding: '0 20px' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#282c3f', marginBottom: '5px' }}>URBAN AURA</h1>
                    <h2 style={{ fontSize: '20px', fontWeight: '400', color: '#535766', marginBottom: '15px' }}>{product.name}</h2>

                    <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #eaeaec', borderRadius: '2px', padding: '2px 8px', marginBottom: '15px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', marginRight: '5px' }}>4.3</span>
                        <FaStar style={{ color: '#03a685', fontSize: '12px' }} />
                        <span style={{ height: '10px', width: '1px', background: '#d4d5d9', margin: '0 5px' }}></span>
                        <span style={{ fontSize: '14px', color: '#535766' }}>6.6k Ratings</span>
                    </div>

                    <div style={{ borderTop: '1px solid #d4d5d9', marginTop: '10px', paddingTop: '15px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                            <span style={{ fontSize: '24px', fontWeight: '700', color: '#282c3f' }}>₹{product.price}</span>
                            <span style={{ fontSize: '20px', color: '#94969f', textDecoration: 'line-through' }}>MRP ₹{product.price * 2}</span>
                            <span style={{ fontSize: '20px', fontWeight: '700', color: '#ff905a' }}>(50% OFF)</span>
                        </div>
                        <p style={{ color: '#03a685', fontSize: '14px', fontWeight: '700', marginBottom: '20px' }}>inclusive of all taxes</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f', marginBottom: '15px' }}>SELECT SIZE <span style={{ color: '#ff3f6c', fontSize: '12px', marginLeft: '10px', cursor: 'pointer' }}>SIZE CHART &gt;</span></h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                                <div key={size} style={{
                                    width: '50px', height: '50px', borderRadius: '50%', border: '1px solid #d4d5d9',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '14px', fontWeight: '700', color: '#282c3f', cursor: 'pointer'
                                }}>
                                    {size}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                        <button
                            onClick={addToCartHandler}
                            disabled={product.countInStock === 0}
                            style={{
                                flex: 1,
                                background: '#ff3f6c',
                                color: '#fff',
                                border: 'none',
                                padding: '15px',
                                borderRadius: '4px',
                                fontSize: '16px',
                                fontWeight: '700',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                        >
                            <FaShoppingBag /> {cartItems.find(x => x.product === product._id) ? 'GO TO BAG' : 'ADD TO BAG'}
                        </button>
                        <button
                            onClick={addToWishlistHandler}
                            style={{
                                flex: 1,
                                background: '#fff',
                                color: wishlistItems.find(x => x.product === product._id) ? '#ff3f6c' : '#282c3f',
                                border: '1px solid #d4d5d9',
                                padding: '15px',
                                borderRadius: '4px',
                                fontSize: '16px',
                                fontWeight: '700',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '10px'
                            }}
                        >
                            {wishlistItems.find(x => x.product === product._id) ? <FaHeart style={{ color: '#ff3f6c' }} /> : <FaHeart />}
                            {wishlistItems.find(x => x.product === product._id) ? 'GO TO WISHLIST' : 'WISHLIST'}
                        </button>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        {/* Delivery Options Placeholder or similar could go here */}
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '4rem', maxWidth: '1200px', margin: '4rem auto 0', padding: '0 20px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#282c3f', marginBottom: '20px' }}>RATINGS & REVIEWS</h2>

                <div style={{ display: 'flex', gap: '40px', marginBottom: '40px', borderBottom: '1px solid #eaeaec', paddingBottom: '30px' }}>
                    {/* Rating Summary Box */}
                    <div style={{ flex: '1', maxWidth: '200px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '48px', fontWeight: '400', color: '#282c3f' }}>{product.rating}</span>
                            <FaStar style={{ fontSize: '24px', color: '#03a685' }} />
                        </div>
                        <p style={{ fontSize: '14px', color: '#535766', marginTop: '5px' }}>{product.numReviews} Verified Buyers</p>
                    </div>

                    {/* Star Progress Bars */}
                    <div style={{ flex: '2', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {[5, 4, 3, 2, 1].map((star) => (
                            <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                                <span style={{ width: '10px', fontWeight: '700' }}>{star}</span> <FaStar style={{ fontSize: '10px', color: '#535766' }} />
                                <div style={{ flex: '1', height: '4px', backgroundColor: '#eaeaec', borderRadius: '2px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: star === 5 ? '70%' : star === 4 ? '20%' : '5%',
                                        height: '100%',
                                        backgroundColor: star >= 4 ? '#03a685' : star === 3 ? '#ff9f00' : '#ff6161'
                                    }}></div>
                                </div>
                                <span style={{ color: '#94969f', minWidth: '30px' }}>{star === 5 ? '60%' : star === 4 ? '25%' : '5%'}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Review List */}
                {product.reviews && product.reviews.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {product.reviews.map((review, index) => (
                            <div key={index} style={{ paddingBottom: '20px', borderBottom: '1px solid #eaeaec' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                    <div style={{
                                        backgroundColor: review.rating >= 4 ? '#03a685' : '#ff6161',
                                        color: '#fff',
                                        padding: '2px 8px',
                                        borderRadius: '2px',
                                        fontSize: '12px',
                                        fontWeight: '700',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '4px'
                                    }}>
                                        {review.rating} <FaStar style={{ fontSize: '10px' }} />
                                    </div>
                                    <span style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f' }}>{review.comment}</span>
                                </div>
                                <div style={{ fontSize: '13px', color: '#535766' }}>
                                    {review.name} <span style={{ color: '#94969f' }}>| {review.createdAt ? review.createdAt.substring(0, 10) : 'Verified Buyer'}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: '#535766' }}>No reviews yet.</p>
                )}
            </div>

            <div style={{ marginTop: '4rem', padding: '20px', backgroundColor: '#fff' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#282c3f', marginBottom: '20px', textTransform: 'uppercase' }}>SIMILAR PRODUCTS</h2>
                    <AIRecommendations category={product.category} productId={product._id} />
                </div>
            </div>
        </div >
    );
};

const AIRecommendations = ({ category, productId }) => {
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        const fetchAI = async () => {
            if (!category) return;
            try {
                // Pass category and productId to API
                const res = await fetch(`/api/ai/recommendations?category=${encodeURIComponent(category)}&id=${productId}`);
                const data = await res.json();
                setRecommendations(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAI();
    }, [category, productId]);

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px' }}>
            {recommendations.map((rec) => (
                <Link key={rec._id} to={`/product/${rec._id}`} style={{ textDecoration: 'none' }}>
                    <div style={{ border: '1px solid #eaeaec', borderRadius: '4px', overflow: 'hidden', transition: 'transform 0.2s', backgroundColor: '#fff' }}>
                        <div style={{ height: '280px', overflow: 'hidden' }}>
                            <img src={rec.image} alt={rec.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '10px' }}>
                            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{rec.brand}</h3>
                            <p style={{ fontSize: '13px', color: '#535766', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{rec.name}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <span style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f' }}>₹{rec.price}</span>
                                <span style={{ fontSize: '12px', color: '#ff905a' }}>(50% OFF)</span>
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}

export default ProductScreen;

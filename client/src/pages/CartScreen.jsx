import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import { FaTrash, FaShieldAlt } from 'react-icons/fa';

const CartScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { cartItems } = cart;

    const addToCartHandler = async (product, qty) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const removeFromCartHandler = async (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    const totalMRP = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const totalDiscount = 0; // Placeholder for now
    const totalAmount = totalMRP - totalDiscount;

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh', paddingBottom: '50px' }}>
            {/* Minimal Header for Bag Steps */}
            <div style={{ padding: '20px 0', borderBottom: '1px solid #f0f0f0', marginBottom: '30px' }}>
                <div className='container' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '980px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', letterSpacing: '2px', color: '#696e79' }}>BRAND LOGO</div>
                    <div style={{ display: 'flex', gap: '5px', fontSize: '12px', fontWeight: '600', letterSpacing: '1px', color: '#535766' }}>
                        <span style={{ color: '#20bd99', borderBottom: '2px solid #20bd99' }}>BAG</span> ----------
                        <span style={{ opacity: 0.5 }}>ADDRESS</span> ----------
                        <span style={{ opacity: 0.5 }}>PAYMENT</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#14958f', fontSize: '12px', fontWeight: '600' }}>
                        <FaShieldAlt /> 100% SECURE
                    </div>
                </div>
            </div>

            <div className='container' style={{ maxWidth: '980px', display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                {/* Left Side - Cart Items */}
                <div style={{ flex: '1.8' }}>
                    {/* Offers/Messages could go here */}

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'center' }}>
                        <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#282c3f' }}>My Shopping Bag ({cartItems.length} Items)</h4>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#282c3f' }}>Total: ₹{totalAmount}</span>
                    </div>

                    {cartItems.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '50px' }}>
                            <p>Your bag is empty</p>
                            <Link to='/' style={{ color: '#ff3f6c', fontWeight: '700' }}>ADD ITEMS FROM WISHLIST</Link>
                        </div>
                    ) : (
                        <div>
                            {cartItems.map((item) => (
                                <div key={item.product} style={{
                                    border: '1px solid #eaeaec',
                                    borderRadius: '4px',
                                    marginBottom: '10px',
                                    padding: '10px',
                                    position: 'relative',
                                    display: 'flex',
                                    gap: '15px',
                                    backgroundColor: '#fff'
                                }}>
                                    <div style={{ width: '111px', height: '148px', flexShrink: 0 }}>
                                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px' }} />
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f', marginBottom: '4px' }}>{item.name}</div>
                                        <div style={{ fontSize: '14px', color: '#535766', marginBottom: '8px' }}>Size: One Size</div> {/* Default size for now */}

                                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '15px', fontSize: '12px' }}>
                                            <div style={{ backgroundColor: '#f0f0f0', padding: '2px 8px', borderRadius: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                Qty:
                                                <select
                                                    value={item.qty}
                                                    onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                                                    style={{ border: 'none', background: 'transparent', fontWeight: '700', cursor: 'pointer' }}
                                                >
                                                    {[...Array(item.countInStock).keys()].map((x) => (
                                                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', gap: '10px', alignItems: 'baseline', marginBottom: '10px' }}>
                                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#282c3f' }}>₹{item.price * item.qty}</span>
                                            {/* <span style={{ textDecoration: 'line-through', fontSize: '12px', color: '#94969f' }}>₹{item.price * 2}</span>
                                            <span style={{ fontSize: '12px', color: '#ff905a' }}>50% OFF</span> */}
                                        </div>

                                        <p style={{ fontSize: '12px', color: '#282c3f' }}>
                                            <span style={{ fontWeight: '700' }}>14 days</span> return available
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => removeFromCartHandler(item.product)}
                                        style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', cursor: 'pointer', color: '#282c3f' }}
                                    >
                                        <FaTrash size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right Side - Price Details */}
                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ padding: '15px', border: '1px solid #eaeaec', borderRadius: '4px' }}>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#535766', marginBottom: '15px' }}>COUPONS</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '14px', fontWeight: '600' }}>Apply Coupons</span>
                            <button style={{ border: '1px solid #ff3f6c', color: '#ff3f6c', background: '#fff', padding: '5px 15px', borderRadius: '2px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>APPLY</button>
                        </div>
                    </div>

                    <div style={{ padding: '15px', border: '1px solid #eaeaec', borderRadius: '4px' }}>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#535766', marginBottom: '20px' }}>PRICE DETAILS ({cartItems.length} Items)</div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px', color: '#282c3f' }}>
                            <span>Total MRP</span>
                            <span>₹{totalMRP}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px', color: '#282c3f' }}>
                            <span>Discount on MRP</span>
                            <span style={{ color: '#03a685' }}>-₹{totalDiscount}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px', color: '#282c3f' }}>
                            <span>Coupon Discount</span>
                            <span style={{ color: '#ff3f6c', cursor: 'pointer' }}>Apply Coupon</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '14px', color: '#282c3f', borderBottom: '1px solid #eaeaec', paddingBottom: '15px' }}>
                            <span>Platform Fee</span>
                            <span style={{ color: '#03a685' }}>FREE</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px', fontWeight: '700', color: '#3e4152' }}>
                            <span>Total Amount</span>
                            <span>₹{totalAmount}</span>
                        </div>
                    </div>

                    <button
                        onClick={checkoutHandler}
                        disabled={cartItems.length === 0}
                        style={{
                            background: '#ff3f6c',
                            color: '#fff',
                            width: '100%',
                            padding: '12px',
                            border: 'none',
                            borderRadius: '3px',
                            fontSize: '14px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            letterSpacing: '1px'
                        }}
                    >
                        PLACE ORDER
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartScreen;

import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

    const formattedItemsPrice = Number(cart.itemsPrice).toFixed(2);
    const shippingPrice = Number(cart.itemsPrice > 100 ? 0 : 10).toFixed(2);
    const taxPrice = Number((0.15 * cart.itemsPrice).toFixed(2));
    const totalPrice = (
        Number(formattedItemsPrice) +
        Number(shippingPrice) +
        Number(taxPrice)
    ).toFixed(2);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice,
                taxPrice,
                totalPrice,
            }).unwrap();
            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div className='container' style={{ marginTop: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                    <div className='glass-card' style={{ marginBottom: '1rem' }}>
                        <h2>Shipping</h2>
                        <p>
                            <strong>Address: </strong>
                            {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                            {cart.shippingAddress.postalCode},{' '}
                            {cart.shippingAddress.country}
                        </p>
                    </div>
                    <div className='glass-card' style={{ marginBottom: '1rem' }}>
                        <h2>Payment Method</h2>
                        <p>
                            <strong>Method: </strong>
                            {cart.paymentMethod}
                        </p>
                    </div>
                    <div className='glass-card'>
                        <h2>Order Items</h2>
                        {cart.cartItems.length === 0 ? <p>Your cart is empty</p> : (
                            <div>
                                {cart.cartItems.map((item, index) => (
                                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                        <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '4px' }} />
                                        <Link to={`/product/${item.product}`}>{item.name}</Link>
                                        <span>{item.qty} x ₹{item.price} = ₹{item.qty * item.price}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className='glass-card'>
                    <h2>Order Summary</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Items</span>
                        <span>₹{formattedItemsPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Shipping</span>
                        <span>₹{shippingPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Tax</span>
                        <span>₹{taxPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span>₹{totalPrice}</span>
                    </div>
                    <button
                        className='btn btn-primary btn-block'
                        disabled={cart.cartItems.length === 0}
                        onClick={placeOrderHandler}
                    >
                        Place Order
                    </button>
                    {isLoading && <p>Loading...</p>}
                    {error && <p style={{ color: 'red' }}>Error placing order</p>}
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderScreen;

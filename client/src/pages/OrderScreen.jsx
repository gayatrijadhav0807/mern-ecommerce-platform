import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useGetOrderDetailsQuery, usePayOrderMutation } from '../slices/ordersApiSlice';

const OrderScreen = () => {
    const { id: orderId } = useParams();

    const { data: order, isLoading, error, refetch } = useGetOrderDetailsQuery(orderId);
    const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();

    useEffect(() => {
        // If we had PayPal script loading, it would go here
    }, []);

    const onPayHandler = async () => {
        // Mock Payment Success
        const paymentResult = {
            id: 'mock_payment_id',
            status: 'COMPLETED',
            update_time: new Date().toISOString(),
            payer: { email_address: 'mock@example.com' },
        };
        await payOrder({ orderId, details: paymentResult });
        refetch();
    };

    if (isLoading) return <div className='container'>Loading...</div>;
    if (error) return <div className='container'>Error loading order</div>;

    return (
        <div className='container' style={{ marginTop: '2rem' }}>
            <h1>Order {order._id}</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                    <div className='glass-card' style={{ marginBottom: '1rem' }}>
                        <h2>Shipping</h2>
                        <p><strong>Name: </strong> {order.user.name}</p>
                        <p><strong>Email: </strong> <a href={`mailto:${order.user.email}`}>{order.user.email}</a></p>
                        <p>
                            <strong>Address: </strong>
                            {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                        {order.isDelivered ? (
                            <div style={{ background: '#4ade80', color: 'black', padding: '0.5rem', borderRadius: '4px' }}>Delivered on {order.deliveredAt}</div>
                        ) : (
                            <div style={{ background: '#f87171', color: 'white', padding: '0.5rem', borderRadius: '4px' }}>Not Delivered</div>
                        )}
                    </div>

                    <div className='glass-card' style={{ marginBottom: '1rem' }}>
                        <h2>Payment Method</h2>
                        <p><strong>Method: </strong> {order.paymentMethod}</p>
                        {order.isPaid ? (
                            <div style={{ background: '#4ade80', color: 'black', padding: '0.5rem', borderRadius: '4px' }}>Paid on {order.paidAt}</div>
                        ) : (
                            <div style={{ background: '#f87171', color: 'white', padding: '0.5rem', borderRadius: '4px' }}>Not Paid</div>
                        )}
                    </div>

                    <div className='glass-card'>
                        <h2>Order Items</h2>
                        {order.orderItems.map((item, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '4px' }} />
                                <Link to={`/product/${item.product}`}>{item.name}</Link>
                                <span>{item.qty} x ₹{item.price} = ₹{item.qty * item.price}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='glass-card'>
                    <h2>Order Summary</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Items</span>
                        <span>₹{order.itemsPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Shipping</span>
                        <span>₹{order.shippingPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <span>Tax</span>
                        <span>₹{order.taxPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span>₹{order.totalPrice}</span>
                    </div>
                    {!order.isPaid && (
                        <button
                            className='btn btn-primary btn-block'
                            onClick={onPayHandler}
                            disabled={loadingPay}
                        >
                            Mock Pay Order
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderScreen;

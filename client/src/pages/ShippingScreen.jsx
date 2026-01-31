import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveShippingAddress } from '../slices/cartSlice';

// We need to add saveShippingAddress to cartSlice first, but I'll implement the UI here
// Assuming the action will be patched in next step

const ShippingScreen = () => {
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || '');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(saveShippingAddress({ address, city, postalCode, country }));
        navigate('/payment');
    };

    return (
        <div className='container' style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <h1>Shipping Address</h1>
            <form onSubmit={submitHandler} className='glass-card'>
                <div style={{ marginBottom: '1rem' }}>
                    <label>Address</label>
                    <input type='text' required value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label>City</label>
                    <input type='text' required value={city} onChange={(e) => setCity(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label>Postal Code</label>
                    <input type='text' required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                    <label>Country</label>
                    <input type='text' required value={country} onChange={(e) => setCountry(e.target.value)} style={{ width: '100%', padding: '0.5rem' }} />
                </div>
                <button type='submit' className='btn btn-primary'>Continue to Payment</button>
            </form>
        </div>
    );
};

export default ShippingScreen;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import HomeScreen from './pages/HomeScreen';
import ProductScreen from './pages/ProductScreen';
import LoginScreen from './pages/LoginScreen';

import RegisterScreen from './pages/RegisterScreen';
import ProfileScreen from './pages/ProfileScreen';
import CartScreen from './pages/CartScreen';

import PaymentScreen from './pages/PaymentScreen';
import PlaceOrderScreen from './pages/PlaceOrderScreen';
import ShippingScreen from './pages/ShippingScreen';
import OrderScreen from './pages/OrderScreen';
import UserListScreen from './pages/admin/UserListScreen';
import WishlistScreen from './pages/WishlistScreen';

function App() {
    return (
        <Router>
            <Header />
            <CategoryBar />
            <main>
                <Routes>
                    <Route path='/' element={<HomeScreen />} />
                    <Route path='/search/:keyword' element={<HomeScreen />} />
                    <Route path='/product/:id' element={<ProductScreen />} />
                    <Route path='/cart' element={<CartScreen />} />
                    <Route path='/login' element={<LoginScreen />} />
                    <Route path='/register' element={<RegisterScreen />} />
                    <Route path='/profile' element={<ProfileScreen />} />
                    <Route path='/wishlist' element={<WishlistScreen />} />
                    <Route path='/shipping' element={<ShippingScreen />} />
                    <Route path='/payment' element={<PaymentScreen />} />
                    <Route path='/placeorder' element={<PlaceOrderScreen />} />
                    <Route path='/order/:id' element={<OrderScreen />} />
                    <Route path='/admin/userlist' element={<UserListScreen />} />
                </Routes>
            </main>
        </Router>
    );
}

export default App;

import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import logo from '../../assets/logo.png';
import loginIcon from '../../assets/login.png';
import cartIcon from '../../assets/cart.png';

const Navbar = () => {
    const { toggleCart, cartItems, user, logout } = useCart();
    return (
        <nav className="relative z-50 w-full px-8 py-5 md:px-16 md:py-8 flex items-center justify-between flex-none">
            {/* Logo */}
            <div className="flex items-center">
                <img src={logo} alt="Shield Eye Logo" className="h-12 md:h-16 w-auto object-contain" />
            </div>

            {/* Central Nav - Pill Shape */}
            <div className="hidden md:flex bg-[#E6F4F1] backdrop-blur-sm rounded-full px-16 py-4 shadow-lg border border-white/60">
                <ul className="flex space-x-16">
                    <li>
                        <Link
                            to="/"
                            className="text-sm font-black text-black tracking-widest hover:text-blue-700 transition-colors"
                        >
                            HOME
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/about"
                            className="text-sm font-black text-black tracking-widest hover:text-blue-700 transition-colors"
                        >
                            ABOUT US
                        </Link>
                    </li>
                    <li className="relative group">
                        <button
                            className="text-sm font-black text-black tracking-widest hover:text-blue-700 transition-colors flex items-center gap-1"
                        >
                            SHOP
                            <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                        </button>
                        {/* Dropdown Menu */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 pt-4 hidden group-hover:block min-w-max z-50">
                            <ul className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2 text-left">
                                {[
                                    { name: 'Frames', path: '/shop/frames' },
                                    { name: 'Contact lenses', path: '/shop/contact-lenses' },
                                    { name: 'Sun glasses', path: '/shop/sun-glasses' },
                                    { name: 'Meet a doctor', path: '/shop/meet-doctor' }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link
                                            to={item.path}
                                            className="block px-6 py-3 text-sm font-bold text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors whitespace-nowrap"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                    <li>
                        <Link
                            to="/contact"
                            className="text-sm font-black text-black tracking-widest hover:text-blue-700 transition-colors"
                        >
                            CONTACT US
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Right Icons - Significantly Larger (w-14 = 56px) */}
            <div className="flex items-center space-x-10">
                <button
                    onClick={toggleCart}
                    className="hover:scale-110 transition-transform relative"
                >
                    <img src={cartIcon} alt="Cart" className="w-12 h-12 md:w-14 md:h-14 object-contain" />
                    {cartItems.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
                            {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                        </span>
                    )}
                </button>

                {user ? (
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-gray-800">Hi, {user.name}</span>
                        <button
                            onClick={logout}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg text-sm transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="hover:scale-110 transition-transform">
                        <img src={loginIcon} alt="Profile" className="w-12 h-12 md:w-14 md:h-14 object-contain" />
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

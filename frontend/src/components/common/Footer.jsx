import React from 'react';
import { Link } from 'react-router-dom';
import fbIcon from '../../assets/facebook.png';
import instaIcon from '../../assets/insta.png';

const Footer = () => {
    return (
        <footer className="relative z-10 w-full bg-white py-6 px-8 md:px-16 border-t border-gray-100 flex-none bg-opacity-95">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Socials */}
                <div className="flex space-x-8">
                    <a href="#" className="hover:opacity-70 transition-opacity">
                        <img src={fbIcon} alt="Facebook" className="w-6 h-6 md:w-7 md:h-7" />
                    </a>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                        <img src={instaIcon} alt="Instagram" className="w-6 h-6 md:w-7 md:h-7" />
                    </a>
                </div>

                {/* Footer Nav */}
                <div className="flex space-x-16 md:space-x-24">
                    <Link to="/" className="text-sm md:text-base font-extrabold text-black tracking-wider hover:text-blue-600 transition-colors">
                        HOME
                    </Link>
                    <Link to="/about" className="text-sm md:text-base font-extrabold text-black tracking-wider hover:text-blue-600 transition-colors">
                        ABOUT US
                    </Link>
                    <div className="relative group">
                        <button className="text-sm md:text-base font-extrabold text-black tracking-wider hover:text-blue-600 transition-colors flex items-center gap-1">
                            SHOP
                            <svg className="w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 15l7-7 7 7"></path></svg>
                        </button>

                        {/* Dropdown Menu - Opens Upwards */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 hidden group-hover:block min-w-max z-50">
                            <ul className="bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2 text-left">
                                {[
                                    { name: 'Frames', path: '/shop/frames' },
                                    { name: 'Contact lenses', path: '/shop/contact-lenses' },
                                    { name: 'Sun glasses', path: '/shop/sun-glasses' },
                                    { name: 'Meet a doctor', path: '#' }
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
                            {/* Invisible bridge to prevent closing when moving mouse */}
                            <div className="absolute w-full h-4 top-full left-0"></div>
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="flex items-start space-x-16 text-sm md:text-base md:pr-8">
                    <div className="flex flex-col items-center">
                        <span className="font-bold text-black mb-1">Telephone</span>
                        <span className="text-black font-medium tracking-wide">+9471 0497858</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-bold text-black mb-1">Email</span>
                        <span className="text-black font-medium tracking-wide">shieldeyeinfo@gmail.com</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

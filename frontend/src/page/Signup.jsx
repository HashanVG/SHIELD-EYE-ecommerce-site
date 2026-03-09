import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

import productService from '../services/productService';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await productService.register(formData);
            alert("Signup successful! Please login.");
            navigate('/login');
        } catch (error) {
            console.error("Signup failed", error);
            const errorMessage = error.response?.data?.message || error.response?.data || error.message || "Signup failed. Please try again.";
            alert(`Signup Error: ${errorMessage}`);
        }
    };

    return (
        <div className="min-h-screen w-full bg-white text-black font-sans flex flex-col">
            <Navbar />

            <main className="flex-grow w-full flex flex-col items-center justify-center p-6 md:p-12">
                <div className="max-w-md w-full bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-gray-100">
                    <h1 className="text-3xl font-black text-center mb-8 uppercase tracking-wide text-gray-900">
                        Create Account
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1ca0c4] focus:ring-2 focus:ring-[#1ca0c4]/20 outline-none transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1ca0c4] focus:ring-2 focus:ring-[#1ca0c4]/20 outline-none transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1ca0c4] focus:ring-2 focus:ring-[#1ca0c4]/20 outline-none transition-all"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#1ca0c4] focus:ring-2 focus:ring-[#1ca0c4]/20 outline-none transition-all"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#1ca0c4] text-white font-bold py-3 rounded-lg hover:bg-[#158aa8] transition-colors shadow-lg uppercase tracking-wide"
                        >
                            Sign Up
                        </button>
                    </form>

                    <div className="mt-8 text-center text-gray-600">
                        <p>
                            Already have an account?{' '}
                            <Link to="/login" className="text-[#1ca0c4] font-bold hover:underline">
                                Log In
                            </Link>
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Signup;

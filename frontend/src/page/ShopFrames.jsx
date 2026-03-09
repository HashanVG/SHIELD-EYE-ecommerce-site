import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import productService from '../services/productService';

// Fallback images or keep them for reference if needed, but we will mostly use backend data.
import frame1 from '../assets/frame1.jpg';
import frame2 from '../assets/frame2.jpg';
import frame3 from '../assets/frame3.jpg';
import frame4 from '../assets/frame4.jpg';
import frame5 from '../assets/frame5.jpg';
import frame6 from '../assets/frame6.jpg';

const ShopFrames = () => {
    const { addToCart } = useCart();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await productService.getAllProducts();
                // Filter for Frames (Category ID = 1)
                // We use optional chaining (?.) just in case a product has no category assigned
                const frames = data.filter(p => p.category?.id === 1);
                setProducts(frames);
            } catch (error) {
                console.error("Failed to load products", error);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full bg-gray-100 text-black font-sans overflow-hidden flex flex-col">
            <Navbar />

            <main className="flex-1 overflow-y-auto w-full flex flex-col">
                <div className="max-w-[1600px] mx-auto px-8 md:px-16 py-12 w-full flex-grow">
                    <h1 className="text-4xl font-black text-center mb-12">PREMIUM OPTICAL FRAMES</h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                        {products.length > 0 ? (
                            products.map((product) => (
                                <div key={product.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col items-center p-6 group relative">
                                    <div className="w-full h-48 mb-6 overflow-hidden rounded-lg bg-white flex items-center justify-center border border-gray-100">
                                        <img
                                            src={product.imageUrl || product.image || "https://via.placeholder.com/300?text=No+Image"}
                                            alt={product.name}
                                            className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = "https://via.placeholder.com/300?text=Error+Loading";
                                            }}
                                        />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">{product.name}</h3>
                                    <p className="text-2xl font-black text-black mb-6">RS.{product.price.toLocaleString()}.00</p>

                                    {/* Morpho Button (Details) */}
                                    <a href={`/product/${product.id}`} className="absolute top-4 right-4 bg-gray-100 p-2 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors" title="View Details">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    </a>

                                    <div className="flex gap-2 w-full">
                                        <a
                                            href={`/product/${product.id}`}
                                            className="flex-1 px-4 py-2 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-700 transition-all text-center text-sm uppercase tracking-wider"
                                        >
                                            More Info
                                        </a>
                                        <button
                                            onClick={() => addToCart(product)}
                                            disabled={product.stock === 0}
                                            className={`flex-1 px-4 py-2 font-bold rounded-lg transition-all text-sm uppercase tracking-wider ${product.stock === 0
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                : 'bg-[#1ca0c4] text-white hover:bg-[#158aa8]'
                                                }`}
                                        >
                                            {product.stock === 0 ? 'No Stock' : 'Add to Cart'}
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center w-full col-span-3 text-xl text-gray-500">
                                No frames available. Please check back later or add some via Admin.
                            </p>
                        )}
                    </div>
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default ShopFrames;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import productService from '../services/productService';

import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await productService.getProduct(id);
                setProduct(data);
            } catch (error) {
                console.error("Failed to load product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product && product.stock > 0) {
            addToCart(product);
        }
    };

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (!product) return <div className="text-center py-20">Product not found.</div>;

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-12">
                <button
                    onClick={() => navigate(-1)}
                    className="mb-8 text-blue-600 hover:underline flex items-center gap-2 font-medium"
                >
                    &larr; Back to Shop
                </button>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-5xl mx-auto flex flex-col md:flex-row">
                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-[500px] bg-gray-100 flex items-center justify-center p-8">
                        <img
                            src={product.imageUrl || product.image || "https://via.placeholder.com/500?text=No+Image"}
                            alt={product.name}
                            className="max-w-full max-h-full object-contain drop-shadow-lg"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "https://via.placeholder.com/500?text=Error+Loading";
                            }}
                        />
                    </div>

                    {/* Details Section */}
                    <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
                        <p className="text-sm text-gray-500 uppercase tracking-widest mb-6 border-b pb-4">
                            {product.category ? product.category.name : 'Uncategorized'}
                        </p>

                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                {product.description || "No description available for this premium product."}
                            </p>
                        </div>

                        <div className="flex items-center justify-between mb-8 bg-gray-50 p-4 rounded-lg">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Price</p>
                                <p className="text-3xl font-black text-blue-600">Rs. {product.price.toLocaleString()}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500 mb-1">Stock Status</p>
                                <p className={`text-xl font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                    {product.stock > 0 ? `${product.stock} Available` : 'Out of Stock'}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0}
                            className={`w-full py-4 text-lg font-bold uppercase tracking-wider rounded-lg shadow-lg transition-all transform hover:-translate-y-1 ${product.stock > 0
                                    ? 'bg-[#1ca0c4] text-white hover:bg-[#158aa8] hover:shadow-xl'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                }`}
                        >
                            {product.stock > 0 ? 'Add to Cart' : 'Sold Out'}
                        </button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ProductDetails;

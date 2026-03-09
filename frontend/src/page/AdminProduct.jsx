import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import productService from '../services/productService';

const AdminProduct = () => {
    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        imageUrl: '',
        categoryId: ''
    });
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [message, setMessage] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchInitialData = async () => {
        try {
            const cats = await productService.getCategories();
            setCategories(cats);
            fetchProducts();
        } catch (error) {
            console.error("Failed to load data", error);
        }
    };

    const fetchProducts = async () => {
        try {
            const data = await productService.getAllProducts();
            setProducts(data);
        } catch (error) {
            console.error("Failed to load products", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await productService.updateProduct(product);
                setMessage('Product updated successfully!');
            } else {
                await productService.addProduct(product);
                setMessage('Product added successfully!');
            }
            setProduct({ name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' });
            setIsEditing(false);
            fetchProducts();
        } catch (error) {
            setMessage('Error saving product.');
        }
    };

    const handleEdit = (prod) => {
        setProduct({
            ...prod,
            categoryId: prod.category ? prod.category.id : ''
        });
        setIsEditing(true);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productService.deleteProduct(id);
                setMessage('Product deleted successfully!');
                fetchProducts();
            } catch (error) {
                setMessage('Error deleting product.');
            }
        }
    };

    const handleCancel = () => {
        setProduct({ name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' });
        setIsEditing(false);
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Form Section */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white p-6 rounded-lg shadow-md sticky top-8">
                            <h2 className="text-2xl font-bold mb-6 text-center">{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
                            {message && <p className={`mb-4 text-center ${message.includes('Error') ? 'text-red-500' : 'text-green-600'}`}>{message}</p>}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="block text-gray-700 font-bold mb-2">Product Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={product.name}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 font-bold mb-2">Description</label>
                                    <textarea
                                        name="description"
                                        value={product.description}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 font-bold mb-2">Category</label>
                                    <select
                                        name="categoryId"
                                        value={product.categoryId}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="flex gap-4 mb-4">
                                    <div className="w-1/2">
                                        <label className="block text-gray-700 font-bold mb-2">Price</label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={product.price}
                                            onChange={handleChange}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="block text-gray-700 font-bold mb-2">Stock</label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={product.stock}
                                            onChange={handleChange}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="mb-6">
                                    <label className="block text-gray-700 font-bold mb-2">Image URL</label>
                                    <input
                                        type="text"
                                        name="imageUrl"
                                        value={product.imageUrl}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        required
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                                    >
                                        {isEditing ? 'Update' : 'Add'}
                                    </button>
                                    {isEditing && (
                                        <button
                                            type="button"
                                            onClick={handleCancel}
                                            className="bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Product List Section */}
                    <div className="w-full lg:w-2/3">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h2 className="text-2xl font-bold mb-6">Existing Products</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full table-auto">
                                    <thead>
                                        <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                                            <th className="py-3 px-6 text-left">Image</th>
                                            <th className="py-3 px-6 text-left">Name</th>
                                            <th className="py-3 px-6 text-left">Category</th>
                                            <th className="py-3 px-6 text-right">Price</th>
                                            <th className="py-3 px-6 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-gray-600 text-sm font-light">
                                        {products.map((prod) => (
                                            <tr key={prod.id} className="border-b border-gray-200 hover:bg-gray-100">
                                                <td className="py-3 px-6 text-left">
                                                    <img src={prod.imageUrl || prod.image} alt={prod.name} className="w-10 h-10 object-cover rounded" />
                                                </td>
                                                <td className="py-3 px-6 text-left font-medium">{prod.name}</td>
                                                <td className="py-3 px-6 text-left">{prod.category ? prod.category.name : 'N/A'}</td>
                                                <td className="py-3 px-6 text-right">Rs. {prod.price}</td>
                                                <td className="py-3 px-6 text-center flex justify-center gap-2">
                                                    <button
                                                        onClick={() => handleEdit(prod)}
                                                        className="bg-yellow-500 text-white py-1 px-3 rounded hover:bg-yellow-600 text-xs"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(prod.id)}
                                                        className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 text-xs"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};


export default AdminProduct;

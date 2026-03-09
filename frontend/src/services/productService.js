import axios from 'axios';

const API_URL = 'http://localhost:8080/products';
const USER_API_URL = 'http://localhost:8080/users';

const getAllProducts = async () => {
    try {
        const response = await axios.get(`${API_URL}/all`);
        return response.data;
    } catch (error) {
        console.error("Error fetching products:", error);
        throw error;
    }
};

const getCategories = async () => {
    try {
        const response = await axios.get(`${API_URL}/categories`);
        return response.data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

const addProduct = async (product) => {
    try {
        const response = await axios.post(`${API_URL}/add`, product);
        return response.data;
    } catch (error) {
        console.error("Error adding product:", error);
        throw error;
    }
};

const login = async (credentials) => {
    try {
        const response = await axios.post(`${USER_API_URL}/login`, credentials);
        return response.data;
    } catch (error) {
        console.error("Error logging in:", error);
        throw error;
    }
};

const register = async (userData) => {
    try {
        const response = await axios.post(`${USER_API_URL}/register`, userData);
        return response.data;
    } catch (error) {
        console.error("Error registering:", error);
        throw error;
    }
};

const deleteProduct = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/delete/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting product:", error);
        throw error;
    }
};

const updateProduct = async (product) => {
    try {
        const response = await axios.put(`${API_URL}/update`, product);
        return response.data;
    } catch (error) {
        console.error("Error updating product:", error);
        throw error;
    }
};

export default {
    getAllProducts,
    getCategories,
    addProduct,
    deleteProduct,
    updateProduct,
    updateProduct,
    login,
    register,
    getProduct: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            console.error("Error fetching product:", error);
            throw error;
        }
    },
    purchaseProduct: async (id) => {
        try {
            const response = await axios.post(`${API_URL}/${id}/purchase`);
            return response.data;
        } catch (error) {
            console.error("Error purchasing product:", error);
            throw error;
        }
    }
};

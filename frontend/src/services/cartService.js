import axios from 'axios';

const API_URL = 'http://localhost:8080/cart';

const addToCart = async (userId, productId, quantity) => {
    try {
        const response = await axios.post(`${API_URL}/add`, null, {
            params: { userId, productId, quantity }
        });
        return response.data;
    } catch (error) {
        console.error("Error adding to cart:", error);
        throw error;
    }
};

const getCartItems = async (userId) => {
    try {
        const response = await axios.get(`${API_URL}/${userId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching cart:", error);
        throw error;
    }
};

const removeFromCart = async (userId, productId) => {
    try {
        const response = await axios.delete(`${API_URL}/remove`, {
            params: { userId, productId }
        });
        return response.data;
    } catch (error) {
        console.error("Error removing from cart:", error);
        throw error;
    }
};

const checkout = async (userId) => {
    try {
        const response = await axios.post('http://localhost:8080/orders/create', null, {
            params: { userId }
        });
        return response.data;
    } catch (error) {
        console.error("Error checking out:", error);
        throw error;
    }
};

export default {
    addToCart,
    getCartItems,
    removeFromCart,
    checkout
};

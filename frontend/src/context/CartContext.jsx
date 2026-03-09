import React, { createContext, useState, useContext, useEffect } from 'react';
import cartService from '../services/cartService';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            fetchCart(parsedUser.id);
        }
    }, []);

    const fetchCart = async (userId) => {
        try {
            const items = await cartService.getCartItems(userId);
            // Transform backend cart items to frontend format if needed
            // Backend returns Cart object with Product inside
            const formattedItems = items.map(item => ({
                ...item.product,
                quantity: item.quantity
            }));
            setCartItems(formattedItems);
        } catch (error) {
            console.error("Failed to fetch cart", error);
        }
    };

    const addToCart = async (product) => {
        if (user) {
            try {
                // Optimistic update
                setCartItems(prevItems => {
                    const existingItem = prevItems.find(item => item.id === product.id);
                    if (existingItem) {
                        return prevItems.map(item =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        );
                    }
                    return [...prevItems, { ...product, quantity: 1 }];
                });

                await cartService.addToCart(user.id, product.id, 1);
                setIsCartOpen(true);
            } catch (error) {
                console.error("Failed to add to cart DB", error);
            }
        } else {
            alert("Please login to add items to your cart.");
            window.location.href = '/login';
        }
    };

    const removeFromCart = async (productId) => {
        if (user) {
            try {
                await cartService.removeFromCart(user.id, productId);
                setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
            } catch (error) {
                console.error("Failed to remove from cart DB", error);
            }
        } else {
            setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
        }
    };

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setCartItems([]);
        window.location.href = '/';
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            isCartOpen,
            addToCart,
            removeFromCart,
            toggleCart,
            cartTotal,
            user,
            logout
        }}>
            {children}
        </CartContext.Provider>
    );
};


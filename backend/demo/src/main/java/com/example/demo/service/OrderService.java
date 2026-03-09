package com.example.demo.service;
import com.example.demo.controller.*;
import com.example.demo.service.*;
import com.example.demo.repository.*;
import com.example.demo.model.*;
import com.example.demo.dto.*;
import com.example.demo.config.*;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    @Transactional
    public Order createOrder(Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        BigDecimal totalPrice = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();
        Order order = new Order(userId, BigDecimal.ZERO, Order.OrderStatus.PENDING);

        for (Cart cart : cartItems) {
            Product product = cart.getProduct();

            // Check stock
            if (product.getStock() < cart.getQuantity()) {
                throw new RuntimeException(
                        "Product " + product.getName() + " is out of stock or insufficient quantity");
            }

            // Decrement Stock
            product.setStock(product.getStock() - cart.getQuantity());
            productRepository.save(product);

            BigDecimal itemTotal = BigDecimal.valueOf(product.getPrice())
                    .multiply(BigDecimal.valueOf(cart.getQuantity()));
            totalPrice = totalPrice.add(itemTotal);

            OrderItem orderItem = new OrderItem(order, product.getId(), cart.getQuantity(),
                    BigDecimal.valueOf(product.getPrice()));
            orderItems.add(orderItem);
        }

        order.setTotalPrice(totalPrice);
        order.setOrderItems(orderItems);

        Order savedOrder = orderRepository.save(order);

        // Clear Cart
        cartRepository.deleteAll(cartItems);

        return savedOrder;
    }
}


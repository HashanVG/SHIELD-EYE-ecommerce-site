package com.example.demo.config;
import com.example.demo.controller.*;
import com.example.demo.service.*;
import com.example.demo.repository.*;
import com.example.demo.model.*;
import com.example.demo.dto.*;
import com.example.demo.config.*;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal; // Import BigDecimal

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        // Fix Admin User
        User admin = userRepository.findByEmail("admin@gmail.com");
        if (admin != null) {
            if (admin.getRole() == null || !admin.getRole().equals(User.Role.ADMIN)) {
                admin.setRole(User.Role.ADMIN);
                userRepository.save(admin);
                System.out.println("UPDATED: 'admin@gmail.com' role set to ADMIN.");
            }
        } else {
            User newAdmin = new User();
            newAdmin.setName("Admin");
            newAdmin.setEmail("admin@gmail.com");
            newAdmin.setPassword("admin123");
            newAdmin.setRole(User.Role.ADMIN);
            newAdmin.setPhone("0000000000");
            userRepository.save(newAdmin);
            System.out.println("CREATED: 'admin@gmail.com' with role ADMIN.");
        }

        // Initialize Categories
        Category frames = createCategoryIfNotFound("Frames");
        Category lenses = createCategoryIfNotFound("Contact Lenses");
        Category sunGlasses = createCategoryIfNotFound("Sun Glasses");

        // Initialize Sample Products if empty
        // Initialize Sample Products (Upsert logic to fix correct data/images)
        createOrUpdateProduct(
                "Daily Comfort Aqua",
                "Premium daily disposable contact lenses for maximum comfort.",
                4500.00,
                100,
                lenses,
                "/contact-lenses/2a0af94e26f37c4d30d6a741cf796c76.jpg");

        createOrUpdateProduct(
                "FreshLook ColorBlends",
                "Vibrant colored contact lenses to enhance your look.",
                4800.00,
                50,
                lenses,
                "/contact-lenses/4f32dbef3f8d27dd15b96607277231fd.jpg");

        createOrUpdateProduct(
                "Air Optix HydraGlyde",
                "HydraGlyde Moisture Matrix for long-lasting comfort.",
                4500.00,
                75,
                lenses,
                "/contact-lenses/b1134db7911a0dab80b57c7f1ff66234.jpg");

        System.out.println("CHECKED/UPDATED: Sample Contact Lenses.");

        // Initialize Sample Sun Glasses
        createOrUpdateProduct(
                "Polarized Aviator Classic",
                "Timeless aviator style with polarized lenses for superior glare reduction.",
                8500.00,
                40,
                sunGlasses,
                "/sun-glasses/478e8c6ccf2364278fd132745fe96a94.jpg");

        createOrUpdateProduct(
                "Retro Square Wayfarer",
                "Classic wayfarer design with modern UV protection.",
                7200.00,
                60,
                sunGlasses,
                "/sun-glasses/9fb7d23373620fe631671e956ad70f85.jpg");

        createOrUpdateProduct(
                "Sport Performance Shield",
                "Wide field of view and secure fit for high-intensity activities.",
                9500.00,
                30,
                sunGlasses,
                "/sun-glasses/a5106baa85165132c44ad31269cdc1a7.jpg");

        createOrUpdateProduct(
                "Urban Chic Round",
                "Trendy round frames perfect for a festival look.",
                6800.00,
                45,
                sunGlasses,
                "/sun-glasses/b5770c59a302364f9906369fc0e36cd8.jpg");

        createOrUpdateProduct(
                "Vintage Cat Eye",
                "Bold cat-eye silhouette for a statement vintage vibe.",
                7900.00,
                25,
                sunGlasses,
                "/sun-glasses/e485e91974817f1ef02299e1cbe0d3a6.jpg");

        createOrUpdateProduct(
                "Modern Geometric",
                "Sharp geometric angles for the contemporary fashionista.",
                8200.00,
                35,
                sunGlasses,
                "/sun-glasses/f4b988edfe12a5792aba609f47966747.jpg");

        System.out.println("CHECKED/UPDATED: Sample Sun Glasses.");

        System.out.println("Data Initialization Complete.");
    }

    private Category createCategoryIfNotFound(String name) {
        Category category = categoryRepository.findByName(name);
        if (category == null) {
            category = new Category();
            category.setName(name);
            category = categoryRepository.save(category);
            System.out.println("CREATED Category: " + name);
        }
        return category;
    }

    private void createOrUpdateProduct(String name, String description, double price, int stock, Category category,
            String imageUrl) {
        Product product = productRepository.findByName(name);
        if (product == null) {
            product = new Product();
            product.setName(name);
            System.out.println("CREATING new product: " + name);
        } else {
            System.out.println("UPDATING existing product: " + name);
        }
        product.setDescription(description);
        product.setPrice(price);
        product.setStock(stock);
        product.setCategory(category);
        product.setImageUrl(imageUrl);
        productRepository.save(product);
    }
}


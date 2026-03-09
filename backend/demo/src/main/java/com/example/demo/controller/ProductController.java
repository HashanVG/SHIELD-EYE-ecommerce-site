package com.example.demo.controller;
import com.example.demo.controller.*;
import com.example.demo.service.*;
import com.example.demo.repository.*;
import com.example.demo.model.*;
import com.example.demo.dto.*;
import com.example.demo.config.*;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = { "http://localhost:3000", "http://localhost:5173" })
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService service;

    @Autowired
    private CategoryRepository categoryRepository;

    // 1. POST: Add a new product
    @PostMapping("/add")
    public Product addProduct(@RequestBody ProductDTO productDTO) {
        return service.saveProduct(productDTO);
    }

    // Purchase product (decrement stock)
    @PostMapping("/{id}/purchase")
    public Product purchaseProduct(@PathVariable Long id) {
        Product existingProduct = service.getProductById(id);
        if (existingProduct != null && existingProduct.getStock() > 0) {
            existingProduct.setStock(existingProduct.getStock() - 1);
            return service.updateProduct(existingProduct);
        }
        return null;
    }

    // 2. GET: Get all products (Frames, Sunglasses, etc.)
    @GetMapping("/all")
    public List<Product> findAllProducts() {
        return service.getAllProducts();
    }

    // 3. GET: Get a specific product by ID
    @GetMapping("/{id}")
    public Product findProductById(@PathVariable Long id) {
        return service.getProductById(id);
    }

    // 4. PUT: Update a product
    @PutMapping("/update")
    public Product updateProduct(@RequestBody Product product) {
        return service.updateProduct(product);
    }

    // 5. DELETE: Remove a product
    @DeleteMapping("/delete/{id}")
    public String deleteProduct(@PathVariable Long id) {
        return service.deleteProduct(id);
    }

    // 6. GET: Get all categories
    @GetMapping("/categories")
    public List<Category> getAllCategories() {
        return categoryRepository.findAll();
    }
}

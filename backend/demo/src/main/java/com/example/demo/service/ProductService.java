package com.example.demo.service;
import com.example.demo.controller.*;
import com.example.demo.service.*;
import com.example.demo.repository.*;
import com.example.demo.model.*;
import com.example.demo.dto.*;
import com.example.demo.config.*;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository repository;

    @Autowired
    private CategoryRepository categoryRepository;

    // POST: Save a product
    public Product saveProduct(ProductDTO productDTO) {
        Category category = categoryRepository.findById(productDTO.getCategoryId()).orElse(null);
        Product product = new Product(
                productDTO.getName(),
                productDTO.getDescription(),
                productDTO.getPrice(),
                productDTO.getStock(),
                productDTO.getImageUrl(),
                category);
        return repository.save(product);
    }

    // GET: Get all products
    public List<Product> getAllProducts() {
        return repository.findAll();
    }

    // GET: Get single product by ID
    public Product getProductById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // DELETE: Delete a product
    public String deleteProduct(Long id) {
        repository.deleteById(id);
        return "Product removed !! " + id;
    }

    // PUT: Update a product
    public Product updateProduct(Product product) {
        Product existingProduct = repository.findById(product.getId()).orElse(null);
        if (existingProduct != null) {
            existingProduct.setName(product.getName());
            existingProduct.setDescription(product.getDescription());
            existingProduct.setStock(product.getStock());
            existingProduct.setCategory(product.getCategory());
            existingProduct.setPrice(product.getPrice());
            existingProduct.setImageUrl(product.getImageUrl());
            return repository.save(existingProduct);
        }
        return null;
    }
}

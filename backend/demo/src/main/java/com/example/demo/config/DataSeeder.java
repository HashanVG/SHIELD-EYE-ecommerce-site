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

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private CategoryRepository categoryRepository;

    @Override
    public void run(String... args) throws Exception {
        seedCategory("Frames");
        seedCategory("Contact Lenses");
    }

    private void seedCategory(String name) {
        if (categoryRepository.findByName(name) == null) {
            categoryRepository.save(new Category(name));
        }
    }
}


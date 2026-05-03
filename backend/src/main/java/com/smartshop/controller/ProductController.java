package com.smartshop.controller;

import com.smartshop.model.Product;
import com.smartshop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired private ProductRepository productRepository;

    /** GET /api/products */
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "name") String sortBy) {

        List<Product> products;
        if (search != null && !search.isBlank()) {
            products = productRepository.searchProducts(search.trim());
        } else if (category != null && !category.isBlank()) {
            products = productRepository.findByCategory_Name(category.trim());
        } else {
            products = productRepository.findAll();
        }

        switch (sortBy) {
            case "price_asc"  -> products.sort(Comparator.comparing(Product::getPrice));
            case "price_desc" -> products.sort(Comparator.comparing(Product::getPrice).reversed());
            case "rating"     -> products.sort(Comparator.comparing(Product::getRating).reversed());
            default           -> products.sort(Comparator.comparing(Product::getName));
        }
        return ResponseEntity.ok(products);
    }

    /** GET /api/products/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        return productRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** POST /api/products — Admin: Add product */
    @PostMapping
    public ResponseEntity<Map<String, Object>> addProduct(
            @RequestBody Product product) {
        Map<String, Object> res = new LinkedHashMap<>();
        if (product.getName() == null || product.getName().isBlank()) {
            res.put("success", false);
            res.put("message", "Product name is required.");
            return ResponseEntity.badRequest().body(res);
        }
        Product saved = productRepository.save(product);
        res.put("success",   true);
        res.put("productId", saved.getProductId());
        res.put("message",   "Product added successfully.");
        return ResponseEntity.ok(res);
    }

    /** PUT /api/products/{id} — Admin: Update */
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateProduct(
            @PathVariable Long id,
            @RequestBody Product updated) {

        Map<String, Object> res = new LinkedHashMap<>();
        return productRepository.findById(id).map(p -> {
            if (updated.getName()          != null) p.setName(updated.getName());
            if (updated.getDescription()   != null) p.setDescription(updated.getDescription());
            if (updated.getPrice()         != null) p.setPrice(updated.getPrice());
            if (updated.getOriginalPrice() != null) p.setOriginalPrice(updated.getOriginalPrice());
            if (updated.getStockQuantity() != null) p.setStockQuantity(updated.getStockQuantity());
            if (updated.getImageUrl()      != null) p.setImageUrl(updated.getImageUrl());
            productRepository.save(p);
            res.put("success", true);
            res.put("message", "Product updated.");
            return ResponseEntity.ok(res);
        }).orElseGet(() -> {
            res.put("success", false);
            res.put("message", "Product not found.");
            return ResponseEntity.notFound().build();
        });
    }

    /** DELETE /api/products/{id} — Admin: Delete */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteProduct(@PathVariable Long id) {
        Map<String, Object> res = new LinkedHashMap<>();
        if (!productRepository.existsById(id)) {
            res.put("success", false);
            res.put("message", "Product not found.");
            return ResponseEntity.notFound().build();
        }
        productRepository.deleteById(id);
        res.put("success", true);
        res.put("message", "Product deleted.");
        return ResponseEntity.ok(res);
    }

    /** GET /api/products/low-stock?threshold=20 */
    @GetMapping("/low-stock")
    public ResponseEntity<List<Product>> getLowStock(
            @RequestParam(defaultValue = "20") int threshold) {
        return ResponseEntity.ok(productRepository.findLowStock(threshold));
    }
}

package com.smartshop.controller;

import com.smartshop.model.Product;
import com.smartshop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "*")
public class RecommendationController {

    @Autowired private ProductRepository productRepository;

    /** GET /api/recommendations/{userId}?category=Electronics&limit=4 */
    @GetMapping("/{userId}")
    public ResponseEntity<List<Product>> getRecommendations(
            @PathVariable Long userId,
            @RequestParam(required = false) String category,
            @RequestParam(defaultValue = "4") int limit) {

        List<Product> all = productRepository.findAll();
        List<Product> recs;

        if (category != null && !category.isBlank()) {
            recs = all.stream()
                .filter(p -> p.getCategory() != null &&
                             category.equalsIgnoreCase(p.getCategory().getName()))
                .sorted(Comparator.comparing(Product::getRating).reversed())
                .limit(limit)
                .collect(Collectors.toList());
        } else {
            recs = all.stream()
                .sorted(Comparator.comparing(Product::getRating).reversed())
                .limit(limit)
                .collect(Collectors.toList());
        }
        return ResponseEntity.ok(recs);
    }

    /** GET /api/recommendations/trending?limit=6 */
    @GetMapping("/trending")
    public ResponseEntity<List<Product>> getTrending(
            @RequestParam(defaultValue = "6") int limit) {
        List<Product> trending = productRepository.findAll().stream()
            .sorted(Comparator.comparing(Product::getRating).reversed())
            .limit(limit)
            .collect(Collectors.toList());
        return ResponseEntity.ok(trending);
    }

    /** GET /api/recommendations/category/{name} */
    @GetMapping("/category/{name}")
    public ResponseEntity<List<Product>> getByCategory(@PathVariable String name) {
        return ResponseEntity.ok(
            productRepository.findByCategory_NameOrderByRatingDesc(name));
    }
}

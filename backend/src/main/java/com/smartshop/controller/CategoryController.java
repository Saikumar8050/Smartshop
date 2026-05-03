package com.smartshop.controller;

import com.smartshop.model.Category;
import com.smartshop.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "*")
public class CategoryController {

    @Autowired private CategoryRepository categoryRepository;

    /** GET /api/categories */
    @GetMapping
    public ResponseEntity<List<Category>> getAll() {
        return ResponseEntity.ok(categoryRepository.findAll());
    }

    /** POST /api/categories — Admin */
    @PostMapping
    public ResponseEntity<Map<String, Object>> add(@RequestBody Category category) {
        Map<String, Object> res = new LinkedHashMap<>();
        if (category.getName() == null || category.getName().isBlank()) {
            res.put("success", false);
            res.put("message", "Category name is required.");
            return ResponseEntity.badRequest().body(res);
        }
        Category saved = categoryRepository.save(category);
        res.put("success",    true);
        res.put("categoryId", saved.getCategoryId());
        res.put("message",    "Category added.");
        return ResponseEntity.ok(res);
    }

    /** DELETE /api/categories/{id} — Admin */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        categoryRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

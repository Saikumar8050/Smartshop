package com.smartshop.controller;

import com.smartshop.model.CartItem;
import com.smartshop.repository.CartRepository;
import com.smartshop.repository.ProductRepository;
import com.smartshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {

    @Autowired private CartRepository   cartRepository;
    @Autowired private UserRepository   userRepository;
    @Autowired private ProductRepository productRepository;

    /** GET /api/cart/{userId} */
    @GetMapping("/{userId}")
    public ResponseEntity<List<CartItem>> getCart(@PathVariable Long userId) {
        return ResponseEntity.ok(cartRepository.findByUser_UserId(userId));
    }

    /** POST /api/cart/add */
    @PostMapping("/add")
    public ResponseEntity<Map<String, Object>> addToCart(
            @RequestParam Long userId,
            @RequestParam Long productId,
            @RequestParam(defaultValue = "1") Integer quantity) {

        Map<String, Object> res = new LinkedHashMap<>();
        Optional<CartItem> existing =
            cartRepository.findByUser_UserIdAndProduct_ProductId(userId, productId);

        if (existing.isPresent()) {
            CartItem item = existing.get();
            item.setQuantity(item.getQuantity() + quantity);
            cartRepository.save(item);
            res.put("message", "Quantity updated.");
        } else {
            var user    = userRepository.findById(userId);
            var product = productRepository.findById(productId);
            if (user.isEmpty() || product.isEmpty()) {
                res.put("success", false);
                res.put("message", "User or product not found.");
                return ResponseEntity.badRequest().body(res);
            }
            CartItem item = new CartItem();
            item.setUser(user.get());
            item.setProduct(product.get());
            item.setQuantity(quantity);
            cartRepository.save(item);
            res.put("message", "Added to cart.");
        }
        res.put("success", true);
        return ResponseEntity.ok(res);
    }

    /** PUT /api/cart/{cartId}/qty */
    @PutMapping("/{cartId}/qty")
    public ResponseEntity<Map<String, Object>> updateQty(
            @PathVariable Long cartId,
            @RequestParam Integer quantity) {

        Map<String, Object> res = new LinkedHashMap<>();
        return cartRepository.findById(cartId).map(item -> {
            if (quantity <= 0) {
                cartRepository.deleteById(cartId);
                res.put("message", "Item removed.");
            } else {
                item.setQuantity(quantity);
                cartRepository.save(item);
                res.put("message", "Quantity updated.");
            }
            res.put("success", true);
            return ResponseEntity.ok(res);
        }).orElseGet(() -> {
            res.put("success", false);
            res.put("message", "Cart item not found.");
            return ResponseEntity.notFound().build();
        });
    }

    /** DELETE /api/cart/remove/{cartId} */
    @DeleteMapping("/remove/{cartId}")
    public ResponseEntity<Void> removeItem(@PathVariable Long cartId) {
        cartRepository.deleteById(cartId);
        return ResponseEntity.noContent().build();
    }

    /** DELETE /api/cart/clear/{userId} */
    @DeleteMapping("/clear/{userId}")
    public ResponseEntity<Void> clearCart(@PathVariable Long userId) {
        cartRepository.deleteByUser_UserId(userId);
        return ResponseEntity.noContent().build();
    }
}

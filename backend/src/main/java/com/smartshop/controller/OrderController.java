package com.smartshop.controller;

import com.smartshop.model.Order;
import com.smartshop.model.User;
import com.smartshop.repository.CartRepository;
import com.smartshop.repository.OrderRepository;
import com.smartshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired private OrderRepository  orderRepository;
    @Autowired private UserRepository   userRepository;
    @Autowired private CartRepository   cartRepository;

    /** GET /api/orders/user/{userId} */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getUserOrders(@PathVariable Long userId) {
        return ResponseEntity.ok(
            orderRepository.findByUser_UserIdOrderByCreatedAtDesc(userId));
    }

    /** GET /api/orders/{orderId} */
    @GetMapping("/{orderId}")
    public ResponseEntity<Order> getOrder(@PathVariable Long orderId) {
        return orderRepository.findById(orderId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** POST /api/orders/place */
    @PostMapping("/place")
    public ResponseEntity<Map<String, Object>> placeOrder(
            @RequestParam Long userId,
            @RequestParam String shippingAddress,
            @RequestParam BigDecimal totalAmount) {

        Map<String, Object> res = new LinkedHashMap<>();
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            res.put("success", false);
            res.put("message", "User not found.");
            return ResponseEntity.badRequest().body(res);
        }

        Order order = new Order();
        order.setUser(userOpt.get());
        order.setTotalAmount(totalAmount);
        order.setShippingAddress(shippingAddress);
        order.setStatus(Order.OrderStatus.PENDING);
        orderRepository.save(order);

        // Clear cart after successful order
        cartRepository.deleteByUser_UserId(userId);

        res.put("success",   true);
        res.put("orderId",   order.getOrderId());
        res.put("status",    order.getStatus());
        res.put("message",   "Order placed! Confirmation sent via email and SMS.");
        return ResponseEntity.ok(res);
    }

    /** PUT /api/orders/{orderId}/status — Admin only */
    @PutMapping("/{orderId}/status")
    public ResponseEntity<Map<String, Object>> updateStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {

        Map<String, Object> res = new LinkedHashMap<>();
        return orderRepository.findById(orderId).map(order -> {
            try {
                order.setStatus(Order.OrderStatus.valueOf(status.toUpperCase()));
                orderRepository.save(order);
                res.put("success", true);
                res.put("newStatus", status.toUpperCase());
                res.put("message",  "Order status updated.");
            } catch (IllegalArgumentException e) {
                res.put("success", false);
                res.put("message", "Invalid status value: " + status);
            }
            return ResponseEntity.ok(res);
        }).orElseGet(() -> {
            res.put("success", false);
            res.put("message", "Order not found.");
            return ResponseEntity.notFound().build();
        });
    }

    /** GET /api/orders/all — Admin: all orders */
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderRepository.findAll());
    }
}

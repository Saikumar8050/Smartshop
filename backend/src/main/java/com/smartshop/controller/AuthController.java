package com.smartshop.controller;

import com.smartshop.model.User;
import com.smartshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    /** POST /api/auth/register */
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(
            @RequestBody Map<String, String> body) {

        Map<String, Object> res = new LinkedHashMap<>();
        String name     = body.get("name");
        String email    = body.get("email");
        String password = body.get("password");
        String phone    = body.get("phone");

        if (name == null || name.isBlank() ||
            email == null || email.isBlank() ||
            password == null || password.length() < 8) {
            res.put("success", false);
            res.put("message", "Name, valid email and password (min 8 chars) are required.");
            return ResponseEntity.badRequest().body(res);
        }

        if (userRepository.existsByEmail(email.trim().toLowerCase())) {
            res.put("success", false);
            res.put("message", "This email is already registered.");
            return ResponseEntity.badRequest().body(res);
        }

        User user = new User();
        user.setName(name.trim());
        user.setEmail(email.trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setPhone(phone != null ? phone.trim() : null);
        user.setRole(User.Role.USER);
        userRepository.save(user);

        res.put("success", true);
        res.put("userId",  user.getUserId());
        res.put("name",    user.getName());
        res.put("email",   user.getEmail());
        res.put("role",    user.getRole());
        res.put("message", "Registration successful!");
        return ResponseEntity.ok(res);
    }

    /** POST /api/auth/login */
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(
            @RequestBody Map<String, String> body) {

        Map<String, Object> res = new LinkedHashMap<>();
        String email    = body.get("email");
        String password = body.get("password");

        if (email == null || password == null) {
            res.put("success", false);
            res.put("message", "Email and password are required.");
            return ResponseEntity.badRequest().body(res);
        }

        Optional<User> userOpt =
            userRepository.findByEmail(email.trim().toLowerCase());

        if (userOpt.isEmpty()) {
            res.put("success", false);
            res.put("message", "No account found with this email.");
            return ResponseEntity.status(401).body(res);
        }

        User user = userOpt.get();
        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            res.put("success", false);
            res.put("message", "Incorrect password.");
            return ResponseEntity.status(401).body(res);
        }

        res.put("success", true);
        res.put("userId",  user.getUserId());
        res.put("name",    user.getName());
        res.put("email",   user.getEmail());
        res.put("role",    user.getRole());
        res.put("message", "Login successful");
        return ResponseEntity.ok(res);
    }
}

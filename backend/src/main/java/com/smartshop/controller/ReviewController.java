package com.smartshop.controller;

import com.smartshop.model.Review;
import com.smartshop.model.Review.Sentiment;
import com.smartshop.repository.ProductRepository;
import com.smartshop.repository.ReviewRepository;
import com.smartshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired private ReviewRepository  reviewRepository;
    @Autowired private ProductRepository productRepository;
    @Autowired private UserRepository    userRepository;

    /** GET /api/reviews/product/{productId} */
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Review>> getProductReviews(
            @PathVariable Long productId) {
        return ResponseEntity.ok(
            reviewRepository.findByProduct_ProductIdOrderByCreatedAtDesc(productId));
    }

    /** POST /api/reviews */
    @PostMapping
    public ResponseEntity<Map<String, Object>> addReview(
            @RequestBody Map<String, Object> body) {

        Map<String, Object> res = new LinkedHashMap<>();
        try {
            Long productId = Long.valueOf(body.get("productId").toString());
            Long userId    = Long.valueOf(body.get("userId").toString());
            int  rating    = Integer.parseInt(body.get("rating").toString());
            String comment = (String) body.getOrDefault("comment", "");

            var product = productRepository.findById(productId);
            var user    = userRepository.findById(userId);
            if (product.isEmpty() || user.isEmpty()) {
                res.put("success", false);
                res.put("message", "Product or user not found.");
                return ResponseEntity.badRequest().body(res);
            }

            Review review = new Review();
            review.setProduct(product.get());
            review.setUser(user.get());
            review.setRating(rating);
            review.setComment(comment);
            review.setSentiment(rating >= 4 ? Sentiment.POSITIVE
                              : rating == 3 ? Sentiment.NEUTRAL
                              : Sentiment.NEGATIVE);
            reviewRepository.save(review);

            res.put("success",  true);
            res.put("reviewId", review.getReviewId());
            res.put("message",  "Review submitted. Thank you!");
            return ResponseEntity.ok(res);
        } catch (Exception e) {
            res.put("success", false);
            res.put("message", "Invalid request: " + e.getMessage());
            return ResponseEntity.badRequest().body(res);
        }
    }

    /** DELETE /api/reviews/{reviewId} — Admin */
    @DeleteMapping("/{reviewId}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long reviewId) {
        reviewRepository.deleteById(reviewId);
        return ResponseEntity.noContent().build();
    }
}

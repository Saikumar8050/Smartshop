// package com.smartshop.model;

// import jakarta.persistence.*;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.time.LocalDateTime;

// @Data
// @NoArgsConstructor
// @Entity
// @Table(name = "reviews")
// public class Review {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     @Column(name = "review_id")
//     private Long reviewId;

//     @ManyToOne(fetch = FetchType.EAGER)
//     @JoinColumn(name = "product_id", nullable = false)
//     private Product product;

//     @ManyToOne(fetch = FetchType.EAGER)
//     @JoinColumn(name = "user_id", nullable = false)
//     private User user;

//     @Column(nullable = false)
//     private Integer rating;

//     @Column(columnDefinition = "TEXT")
//     private String comment;

//     @Enumerated(EnumType.STRING)
//     @Column(length = 10)
//     private Sentiment sentiment = Sentiment.NEUTRAL;

//     @Column(name = "created_at", updatable = false)
//     private LocalDateTime createdAt = LocalDateTime.now();

//     public enum Sentiment {
//         POSITIVE, NEUTRAL, NEGATIVE
//     }
// }


package com.smartshop.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reviews")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "review_id")
    private Long reviewId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private Integer rating;

    @Column(columnDefinition = "TEXT")
    private String comment;

    @Enumerated(EnumType.STRING)
    @Column(length = 10)
    private Sentiment sentiment = Sentiment.NEUTRAL;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Sentiment {
        POSITIVE, NEUTRAL, NEGATIVE
    }

    // ===== GETTERS =====

    public Long getReviewId() {
        return reviewId;
    }

    public Product getProduct() {
        return product;
    }

    public User getUser() {
        return user;
    }

    public Integer getRating() {
        return rating;
    }

    public String getComment() {
        return comment;
    }

    public Sentiment getSentiment() {
        return sentiment;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    // ===== SETTERS =====

    public void setReviewId(Long reviewId) {
        this.reviewId = reviewId;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public void setSentiment(Sentiment sentiment) {
        this.sentiment = sentiment;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
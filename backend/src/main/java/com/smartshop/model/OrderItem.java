// package com.smartshop.model;

// import com.fasterxml.jackson.annotation.JsonIgnore;
// import jakarta.persistence.*;
// import lombok.Data;
// import lombok.NoArgsConstructor;
// import java.math.BigDecimal;

// @Data
// @NoArgsConstructor
// @Entity
// @Table(name = "order_items")
// public class OrderItem {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     @Column(name = "item_id")
//     private Long itemId;

//     @JsonIgnore
//     @ManyToOne(fetch = FetchType.LAZY)
//     @JoinColumn(name = "order_id", nullable = false)
//     private Order order;

//     @ManyToOne(fetch = FetchType.EAGER)
//     @JoinColumn(name = "product_id")
//     private Product product;

//     @Column(nullable = false)
//     private Integer quantity;

//     @Column(nullable = false, precision = 10, scale = 2)
//     private BigDecimal price;
// }


package com.smartshop.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "order_items")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "item_id")
    private Long itemId;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id")
    private Product product;

    @Column(nullable = false)
    private Integer quantity;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    // ===== GETTERS =====

    public Long getItemId() {
        return itemId;
    }

    public Order getOrder() {
        return order;
    }

    public Product getProduct() {
        return product;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public BigDecimal getPrice() {
        return price;
    }

    // ===== SETTERS =====

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public void setOrder(Order order) {
        this.order = order;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }
}
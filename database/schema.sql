-- SmartShop NEXUS Database Schema
-- Compatible with MySQL 8.0+ / MariaDB 10.6+

CREATE DATABASE IF NOT EXISTS smartshop_nexus CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smartshop_nexus;

-- Categories
CREATE TABLE IF NOT EXISTS categories (
    category_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

-- Users
CREATE TABLE IF NOT EXISTS users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('USER', 'ADMIN') DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products
CREATE TABLE IF NOT EXISTS products (
    product_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    stock_quantity INT DEFAULT 0,
    category_id BIGINT,
    image_url VARCHAR(500),
    sustainability_score INT DEFAULT 5,
    rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE SET NULL
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
    order_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM('PENDING','PROCESSING','SHIPPED','DELIVERED','CANCELLED') DEFAULT 'PENDING',
    shipping_address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- Order Items
CREATE TABLE IF NOT EXISTS order_items (
    item_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE SET NULL
);

-- Cart
CREATE TABLE IF NOT EXISTS cart (
    cart_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_product (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Wishlist
CREATE TABLE IF NOT EXISTS wishlist (
    wishlist_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_wishlist (user_id, product_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
    review_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- =====================
-- SEED DATA
-- =====================
INSERT IGNORE INTO categories (name, description) VALUES
('Electronics', 'Gadgets, devices and tech products'),
('Clothing', 'Apparel and fashion'),
('Sports', 'Sports, fitness and outdoor'),
('Home & Kitchen', 'Home appliances and kitchen essentials'),
('Books', 'Books, guides and educational material');

INSERT IGNORE INTO users (name, email, password_hash, role) VALUES
('Admin User', 'admin@smartshop.in', 'admin123', 'ADMIN'),
('Demo Customer', 'demo@smartshop.in', 'demo123', 'USER');

INSERT IGNORE INTO products (name, description, price, original_price, stock_quantity, category_id, sustainability_score, rating, review_count) VALUES
('Wireless Earbuds Pro X', 'Premium noise-cancelling earbuds with 30hr battery and LDAC support.', 2999.00, 4999.00, 50, 1, 7, 4.5, 128),
('Smart Watch Series X', 'Advanced fitness tracker with ECG, SpO2 and 7-day battery.', 8999.00, 12999.00, 30, 1, 6, 4.3, 95),
('Laptop UltraSlim Pro', '15.6" FHD, 12th Gen i7, 16GB RAM, 512GB NVMe SSD.', 45999.00, 55999.00, 15, 1, 5, 4.7, 210),
('Premium Organic Cotton Tee', 'GOTS-certified 100% organic cotton, natural dyes.', 799.00, 1299.00, 200, 2, 9, 4.2, 67),
('Running Shoes Elite V3', 'Ultra-lightweight with CloudBurst midsole and Vibram outsole.', 3499.00, 4999.00, 80, 3, 6, 4.6, 183),
('Smart Air Purifier 500X', 'H14 HEPA, 500 sq ft coverage, UV-C, WiFi control.', 12999.00, 16999.00, 25, 4, 9, 4.4, 54),
('Eco Yoga Mat Pro', 'Natural rubber, FSC certified, 6mm thick with alignment guide.', 1299.00, 1999.00, 120, 3, 10, 4.8, 312),
('Smart Coffee Maker Deluxe', 'Built-in burr grinder, 12-cup thermal carafe, app scheduling.', 4999.00, 6999.00, 40, 4, 7, 4.5, 89),
('Python Mastery Complete Guide', '620 pages, Python 3.12, 18 complete projects.', 599.00, 899.00, 150, 5, 8, 4.9, 445),
('360 Bluetooth Speaker Max', '20W, three-driver, IPX7, 12hr, powerbank mode.', 2499.00, 3499.00, 60, 1, 6, 4.4, 156),
('Bamboo Fusion Water Bottle', '750ml triple-wall vacuum, Moso bamboo sleeve, 24hr cold.', 899.00, 1299.00, 200, 3, 10, 4.7, 98),
('Gaming Headset RGB Ultra', '50mm titanium drivers, 7.1 Dolby Atmos, AI mic noise suppression.', 3999.00, 5999.00, 45, 1, 4, 4.3, 267);

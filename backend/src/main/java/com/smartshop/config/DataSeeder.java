package com.smartshop.config;

import com.smartshop.model.Category;
import com.smartshop.model.Product;
import com.smartshop.model.User;
import com.smartshop.repository.CategoryRepository;
import com.smartshop.repository.ProductRepository;
import com.smartshop.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

/**
 * DataSeeder — automatically seeds demo data on first startup.
 * Uses setter-based construction to avoid @AllArgsConstructor
 * field-order issues in Eclipse with Lombok.
 */
@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedData(
            CategoryRepository categoryRepository,
            ProductRepository productRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            // ── Only seed if database is empty ───────────────
            if (categoryRepository.count() > 0) {
                System.out.println("✅ SmartShop NEXUS: Data already exists, skipping seed.");
                return;
            }

            // ── CATEGORIES ────────────────────────────────────
            Category electronics = new Category();
            electronics.setName("Electronics");
            electronics.setDescription("Gadgets, devices and tech products");
            electronics = categoryRepository.save(electronics);

            Category clothing = new Category();
            clothing.setName("Clothing");
            clothing.setDescription("Apparel and fashion");
            clothing = categoryRepository.save(clothing);

            Category sports = new Category();
            sports.setName("Sports");
            sports.setDescription("Sports, fitness and outdoor gear");
            sports = categoryRepository.save(sports);

            Category home = new Category();
            home.setName("Home & Kitchen");
            home.setDescription("Home appliances and kitchen essentials");
            home = categoryRepository.save(home);

            Category books = new Category();
            books.setName("Books");
            books.setDescription("Books, guides and educational material");
            books = categoryRepository.save(books);

            System.out.println("✅ Categories seeded (5)");

            // ── USERS ─────────────────────────────────────────
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@smartshop.in");
            admin.setPasswordHash(passwordEncoder.encode("Admin@123"));
            admin.setPhone("+91 98765 43210");
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);

            User demo = new User();
            demo.setName("Demo Customer");
            demo.setEmail("demo@smartshop.in");
            demo.setPasswordHash(passwordEncoder.encode("Demo@1234"));
            demo.setPhone("+91 90000 11111");
            demo.setRole(User.Role.USER);
            userRepository.save(demo);

            System.out.println("✅ Users seeded (2)");
            System.out.println("   Admin : admin@smartshop.in  /  Admin@123");
            System.out.println("   User  : demo@smartshop.in   /  Demo@1234");

            // ── PRODUCTS ──────────────────────────────────────
            saveProduct(productRepository,
                "Wireless Earbuds Pro X",
                "Premium noise-cancelling earbuds with 30hr battery and LDAC support.",
                "2999", "4999", 50, electronics,
                "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
                7, "4.5", 128);

            saveProduct(productRepository,
                "Smart Watch Series X",
                "Advanced fitness tracker with ECG, SpO2 and 7-day battery.",
                "8999", "12999", 30, electronics,
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
                6, "4.3", 95);

            saveProduct(productRepository,
                "Laptop UltraSlim Pro",
                "15.6 FHD, 12th Gen i7, 16GB RAM, 512GB NVMe SSD.",
                "45999", "55999", 15, electronics,
                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400",
                5, "4.7", 210);

            saveProduct(productRepository,
                "Premium Organic Cotton Tee",
                "GOTS-certified 100% organic cotton, natural plant dyes.",
                "799", "1299", 200, clothing,
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
                9, "4.2", 67);

            saveProduct(productRepository,
                "Running Shoes Elite V3",
                "Ultra-lightweight CloudBurst midsole with Vibram outsole.",
                "3499", "4999", 80, sports,
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
                6, "4.6", 183);

            saveProduct(productRepository,
                "Smart Air Purifier 500X",
                "H14 True HEPA, 500 sq ft coverage, UV-C sterilization, WiFi.",
                "12999", "16999", 25, home,
                "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400",
                9, "4.4", 54);

            saveProduct(productRepository,
                "Eco Yoga Mat Pro",
                "FSC-certified natural rubber, 6mm thick, alignment guide.",
                "1299", "1999", 120, sports,
                "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
                10, "4.8", 312);

            saveProduct(productRepository,
                "Smart Coffee Maker Deluxe",
                "Built-in burr grinder, 12-cup thermal carafe, app scheduling.",
                "4999", "6999", 40, home,
                "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
                7, "4.5", 89);

            saveProduct(productRepository,
                "Python Mastery Complete Guide",
                "620 pages, Python 3.12, 18 real-world projects.",
                "599", "899", 150, books,
                "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
                8, "4.9", 445);

            saveProduct(productRepository,
                "360 Bluetooth Speaker Max",
                "20W, three-driver, IPX7 waterproof, 12hr battery, powerbank.",
                "2499", "3499", 60, electronics,
                "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
                6, "4.4", 156);

            saveProduct(productRepository,
                "Bamboo Fusion Water Bottle",
                "750ml triple-wall vacuum, Moso bamboo sleeve, 24hr cold.",
                "899", "1299", 200, sports,
                "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
                10, "4.7", 98);

            saveProduct(productRepository,
                "Gaming Headset RGB Ultra",
                "50mm titanium drivers, 7.1 Dolby Atmos, AI mic noise suppression.",
                "3999", "5999", 45, electronics,
                "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
                4, "4.3", 267);

            System.out.println("✅ Products seeded (12)");
            System.out.println("────────────────────────────────────────────────────");
            System.out.println("🚀 SmartShop NEXUS is ready!");
            System.out.println("   API  : http://localhost:8080/api/products");
            System.out.println("   H2   : http://localhost:8080/h2-console");
            System.out.println("────────────────────────────────────────────────────");
        };
    }

    /**
     * Helper: builds and saves a Product using setters only.
     * No all-args constructor — avoids Lombok/Eclipse field-order issues.
     */
    private void saveProduct(ProductRepository repo,
                              String name, String description,
                              String price, String originalPrice,
                              int stock, Category category,
                              String imageUrl, int ecoScore,
                              String rating, int reviewCount) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setOriginalPrice(new BigDecimal(originalPrice));
        p.setStockQuantity(stock);
        p.setCategory(category);
        p.setImageUrl(imageUrl);
        p.setSustainabilityScore(ecoScore);
        p.setRating(new BigDecimal(rating));
        p.setReviewCount(reviewCount);
        repo.save(p);
    }
}

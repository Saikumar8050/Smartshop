# ⚡ SmartShop NEXUS — Enhanced E-Commerce Platform

## 🚀 What's New (Enhanced Version)

### 🎨 UI/Design
- **Futuristic light theme** — holographic gradients, no black backgrounds
- **Orbitron + Exo 2 fonts** for a sci-fi aesthetic
- **Animated hero** with floating cards and pulse orbs
- **Full navigation menu bar** with dropdown categories
- **Responsive design** — works on mobile, tablet, desktop

### 🛍️ Products
- **12 detailed products** with rich descriptions (200-300 words each)
- **4 photos per product** — Front, Side, Detail, In-Use views
- **Multi-image gallery modal** — click thumbnails to switch angles
- **Color/size selector**, sustainability score, specs grid, features tags
- **AI recommendations** based on browsing history

### 🔔 Order Notifications
- **Email notification popup** after order placement
- **SMS/Mobile alert popup** 1.5s after email
- Includes Order ID, total, estimated delivery date

### 🤖 ShopBot AI
- Smart chat assistant with category-aware responses
- Voice search (Web Speech API)
- Coupon codes: `NEXUS10`, `WELCOME20`, `ECO15`

### 🔧 Bug Fixes (Eclipse/Java)
- Moved inline interfaces to proper `repository` package
- Fixed `User` model field naming (`passwordHash`, `Role.USER/ADMIN`)
- Fixed `SecurityConfig` to use modern Spring Security 6 lambda DSL
- All classes made `public` for Eclipse visibility
- Null-safe checks in all controller endpoints
- `Category` extracted to its own file
- Consistent import structure — no duplicate interfaces

---

## 📁 Project Structure
```
smartshop-nexus/
├── frontend/
│   ├── index.html          ← Main shop (products, hero, AI recs)
│   ├── css/style.css       ← Futuristic stylesheet
│   ├── js/
│   │   ├── data.js         ← 12 products with full data
│   │   ├── app.js          ← Cart, wishlist, search, modal
│   │   └── chat.js         ← ShopBot AI
│   └── pages/
│       ├── login.html      ← Login with demo buttons
│       ├── register.html   ← Register with strength meter
│       ├── cart.html       ← Cart + checkout + notifications
│       ├── orders.html     ← Order history + tracking
│       ├── wishlist.html   ← Saved products
│       └── admin.html      ← Admin dashboard
├── backend/
│   └── src/main/java/com/smartshop/
│       ├── controller/     ← REST API controllers
│       ├── model/          ← JPA entities
│       ├── repository/     ← Spring Data repositories
│       └── util/           ← Security config
└── database/
    └── schema.sql          ← MySQL schema + seed data
```

## 🏃 Quick Start (Frontend Only)
Open `frontend/index.html` in any browser. No server needed.

## ⚙️ Backend Setup (Eclipse / Spring Boot)
1. Open Eclipse → Import Maven Project → select `backend/`
2. Run `database/schema.sql` in MySQL Workbench
3. Edit `backend/src/main/resources/application.properties`:
   ```
   spring.datasource.url=jdbc:mysql://localhost:3306/smartshop_nexus
   spring.datasource.username=root
   spring.datasource.password=yourpassword
   ```
4. Right-click `SmartShopApplication.java` → Run As → Spring Boot App
5. API runs on `http://localhost:8080`

## 🎮 Demo Login
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@smartshop.in | admin123 |
| Customer | demo@smartshop.in | demo123 |

Or use the **Demo Login buttons** on the login page.

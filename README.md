# coding-project-template
n

**Paradise Nursery** is a React-based e-commerce shopping application designed to provide customers with a seamless online experience for browsing and purchasing beautiful indoor houseplants.

The application allows users to explore different categories of houseplants, view product information and prices, add plants to their shopping carts, manage product quantities, and calculate their total shopping costs.

This project was developed as part of a front-end development practice and final project to demonstrate practical knowledge of React.js, JavaScript, component-based architecture, state management, and responsive web design.

## 🌱 Project Overview

Paradise Nursery aims to bring nature closer to people by making beautiful and affordable indoor plants accessible through an intuitive online shopping platform.

The application consists of three main pages:

1. **Landing Page:** Introduces Paradise Nursery and provides a Get Started button to access the available plants.
2. **Product Listing Page:** Displays available houseplants organized into different categories, with product images, descriptions, prices, and Add to Cart functionality.
3. **Shopping Cart Page:** Displays selected products, quantities, individual prices, subtotals, and the overall shopping cost.

## ✨ Key Features

### 1. Landing Page
- Attractive background image.
- Paradise Nursery company branding.
- Company introduction and description.
- Get Started button for navigating to the product listing page.
- Responsive page layout.

### 2. Product Listing Page
- Displays nine different houseplants.
- Products organized into three categories:
  - Air Purifying Plants
  - Succulents
  - Tropical Plants
- Product thumbnails and descriptions.
- Individual product pricing.
- Add to Cart buttons.
- Automatic shopping cart updates.

### 3. Shopping Cart Page
- Displays all selected houseplants.
- Shows product images and names.
- Displays individual product prices.
- Increase and decrease quantity controls.
- Automatic subtotal calculation.
- Automatic grand total calculation.
- Delete functionality for individual products.
- Displays the total number of plants in the cart.
- Continue Shopping button.
- Checkout button.

### 4. Shopping Cart Management
- Dynamic shopping cart counter.
- React state management using the `useState` Hook.
- Automatic updates using the `useEffect` Hook.
- Browser Local Storage integration to preserve cart information after refreshing the page.
- Automatic removal of products when their quantities reach zero.

### 5. Responsive Design
- Responsive product grid.
- Mobile-friendly navigation.
- Flexible shopping cart layout.
- Optimized display across desktop, tablet, and mobile devices.

## 🛠️ Technologies Used

The application was developed using the following technologies:

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript (ES6+) | Application functionality |
| React.js | Front-end development |
| React Router DOM | Application navigation |
| React Hooks | State and lifecycle management |
| Local Storage API | Persistent shopping cart data |
| Vite | Development server and build tool |
| Git | Version control |
| GitHub | Source code repository |
| GitHub Pages | Application deployment |

## 📂 Project Structure

```text
paradise-nursery/
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── PlantCard.jsx
│   │   └── CartItem.jsx
│   │
│   ├── data/
│   │   └── plants.js
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── ProductListingPage.jsx
│   │   └── ShoppingCartPage.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

Follow the instructions below to download, install, and run the project locally.

### Prerequisites

Ensure you have the following installed:

- Node.js
- npm (Node Package Manager)
- Git
- A code editor such as Visual Studio Code.
- A modern web browser.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/paradise-nursery.git
```

### 2. Navigate to the Project Directory

```bash
cd paradise-nursery
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open your browser and navigate to:

```text
http://localhost:5173/
```

The Paradise Nursery application should now be running locally.

## 🛒 How to Use the Application

1. Open the Paradise Nursery homepage.
2. Click the **Get Started** button.
3. Browse the available houseplants across the three product categories.
4. Click **Add to Cart** to select your preferred plants.
5. Check the shopping cart icon to see the total number of selected plants.
6. Navigate to the shopping cart page.
7. Use the `+` button to increase product quantities.
8. Use the `−` button to decrease product quantities.
9. Click **Delete** to remove a product from your cart.
10. Review your total number of plants and overall shopping cost.
11. Click **Continue Shopping** to return to the product listing page.
12. Click **Checkout** to view the checkout confirmation message.

## ⚙️ Available Scripts

The following npm scripts are available:

| Command | Description |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build locally |
| `npm run deploy` | Deploys the application to GitHub Pages |

## 🌍 Deployment

The Paradise Nursery application is configured for deployment using GitHub Pages.

### Deployment Instructions

Install the GitHub Pages package:

```bash
npm install gh-pages --save-dev
```

Add the following deployment scripts to the `scripts` section of `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Deploy the application:

```bash
npm run deploy
```

After successful deployment, the application will be accessible through:

```text
https://YOUR_USERNAME.github.io/paradise-nursery/
```

Replace `YOUR_USERNAME` with your GitHub username.

## 📋 Project Requirements

The application implements the following project requirements:

- Creation of three application pages.
- Landing page with company information and background image.
- Product listing with at least six houseplants.
- Organization of products into at least three categories.
- Product images, names, and prices.
- Add to Cart functionality.
- Dynamic shopping cart counter.
- Shopping cart quantity management.
- Increase and decrease product quantities.
- Delete individual products.
- Automatic shopping cost calculation.
- Continue Shopping and Checkout buttons.
- Public GitHub repository.
- GitHub Pages deployment.

## 🔮 Future Improvements

Potential improvements for future versions include:

- User registration and authentication.
- Product search and filtering.
- Product details pages.
- Wishlist functionality.
- Product ratings and customer reviews.
- Payment gateway integration.
- Order history and tracking.
- Backend API integration.
- Database management.
- Administrative product management dashboard.

## ⚠️ Limitations

This project is currently a front-end shopping application.

The checkout button displays a confirmation message and does not process actual payments. Product information is stored locally in the application, and shopping cart persistence uses browser Local Storage.

## 👨‍💻 Author

**Taiwo Olatunde Ajayi**

Full-Stack Creative/Software Engineer & AI-Powered Product Developer.

Founder – Adavi Digital Media Concepts.

GitHub: https://github.com/YOUR_USERNAME

<<<<<<< HEAD
=======

>>>>>>> cedbce3 (Added modified updated README.md)
## 📄 License

This project is developed for educational and demonstration purposes.

It is available for learning, experimentation, and further development.

---

<<<<<<< HEAD
**Paradise Nursery – Bring Nature Into Your Home.** 🌿
=======
**Paradise Nursery – Bring Nature Into Your Home.** 🌿
>>>>>>> cedbce3 (Added modified updated README.md)

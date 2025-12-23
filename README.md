# ShopHub - E-Commerce Application

A modern, high-performance React e-commerce application built with Redux Toolkit (RTK Query) for state management and data fetching.

## 🚀 Features

### Authentication
- Simple login page with session persistence
- Protected routes for cart and edit functionality
- Credentials: `user` / `password`

### Product Management
- Browse products with grid layout
- Search products by title
- Filter by category
- Sort by price, rating, or name
- Infinite scroll pagination (10 products per load)
- View detailed product information
- Edit product details (title, price, description, category)
- Delete products with confirmation modal

### Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart (localStorage)
- Order summary with subtotal, shipping, and tax
- Free shipping on orders over $50

### UI/UX
- Responsive design (desktop, tablet, mobile)
- Mobile hamburger menu
- Loading spinners and skeleton states
- Toast notifications for actions
- Error handling with retry options
- Auto-refresh data on window focus

## 🛠️ Tech Stack

- **React 18** - UI library
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **React Router v6** - Client-side routing
- **Vite** - Build tool
- **CSS3** - Styling (no external UI library)

## 📁 Project Structure

```
product-app/
├── src/
│   ├── components/
│   │   ├── ConfirmModal.jsx    # Delete confirmation modal
│   │   ├── Footer.jsx          # Site footer
│   │   ├── Header.jsx          # Navigation with mobile menu
│   │   ├── Login.jsx           # Login form
│   │   ├── ProductCard.jsx     # Product grid item
│   │   ├── ProtectedRoute.jsx  # Auth route wrapper
│   │   └── Toast.jsx           # Notification component
│   ├── pages/
│   │   ├── CartPage.jsx        # Shopping cart
│   │   ├── EditProductPage.jsx # Edit product form
│   │   ├── HomePage.jsx        # Landing page
│   │   ├── ProductDetailPage.jsx # Single product view
│   │   └── ProductsPage.jsx    # Product listing with filters
│   ├── store/
│   │   ├── api/
│   │   │   └── productsApi.js  # RTK Query API endpoints
│   │   ├── slices/
│   │   │   ├── authSlice.js    # Authentication state
│   │   │   └── cartSlice.js    # Shopping cart state
│   │   └── index.js            # Store configuration
│   ├── App.jsx                 # Root component with routes
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🔌 API Endpoints

Using [Fake Store API](https://fakestoreapi.com/):

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Fetch all products |
| GET | `/products/{id}` | Fetch single product |
| GET | `/products/categories` | Fetch categories |
| PUT | `/products/{id}` | Update product |
| DELETE | `/products/{id}` | Delete product |

## ⚙️ Installation

```bash
# Clone or navigate to project
cd product-app

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔑 Login Credentials

```
Username: user
Password: password
```

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 481px - 768px
- **Mobile**: ≤ 480px

## ✨ Key Implementation Details

### RTK Query Configuration
- Automatic caching of API responses
- `refetchOnFocus: true` - Data refreshes when tab regains focus
- Optimistic updates for mutations (edit/delete)
- Tag-based cache invalidation

### State Persistence
- Auth state: `sessionStorage`
- Cart state: `localStorage`

### Performance Optimizations
- Memoized components with `React.memo`
- `useMemo` for filtered/sorted product lists
- `useCallback` for event handlers
- Lazy image loading
- Infinite scroll instead of loading all products

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on http://localhost:5173 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🎨 Color Palette

- Primary: `#e94560` (Red/Pink)
- Secondary: `#1a1a2e` (Dark Blue)
- Accent: `#0f3460` (Navy)
- Success: `#28a745` (Green)
- Error: `#dc3545` (Red)
- Background: `#f8f9fa` (Light Gray)

## 📄 License

MIT

import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>🛍️ ShopHub</h3>
          <p>Your one-stop destination for quality products at great prices.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <div className="footer-section">
          <h3>Categories</h3>
          <Link to="/products?category=electronics">Electronics</Link>
          <Link to="/products?category=jewelery">Jewelry</Link>
          <Link to="/products?category=men's clothing">Men's Clothing</Link>
          <Link to="/products?category=women's clothing">Women's Clothing</Link>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>support@shophub.com</p>
          <p>1-800-SHOP-HUB</p>
          <p>Greater Noida</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 ShopHub. All rights reserved.</p>
      </div>
    </footer>
  )
}

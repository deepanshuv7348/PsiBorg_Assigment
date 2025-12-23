import { Link } from 'react-router-dom'
import { useGetProductsQuery } from '../store/api/productsApi'
import ProductCard from '../components/ProductCard'

export default function HomePage() {
  const { data: products, isLoading } = useGetProductsQuery()

  const featuredProducts = products?.slice(0, 8) || []

  return (
    <>
      <section className="hero">
        <h1>Welcome to ShopHub</h1>
        <p>Discover amazing products at unbeatable prices. Shop the latest trends in electronics, fashion, and more.</p>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '25px' }}>
          Shop Now →
        </Link>
      </section>

      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '40px 0 25px' }}>
          <h2 style={{ fontSize: '28px', color: '#1a1a2e' }}>Featured Products</h2>
          <Link to="/products" style={{ color: '#e94560', fontWeight: '600' }}>View All →</Link>
        </div>

        {isLoading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p className="loading-text">Loading products...</p>
          </div>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <section style={{ marginTop: '60px', textAlign: 'center', padding: '50px', background: 'white', borderRadius: '16px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '15px', color: '#1a1a2e' }}>Why Shop With Us?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginTop: '30px' }}>
            <div>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>🚚</div>
              <h3 style={{ marginBottom: '10px' }}>Free Shipping</h3>
              <p style={{ color: '#666' }}>On orders over $50</p>
            </div>
            <div>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>🔒</div>
              <h3 style={{ marginBottom: '10px' }}>Secure Payment</h3>
              <p style={{ color: '#666' }}>100% secure checkout</p>
            </div>
            <div>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>↩️</div>
              <h3 style={{ marginBottom: '10px' }}>Easy Returns</h3>
              <p style={{ color: '#666' }}>30-day return policy</p>
            </div>
            <div>
              <div style={{ fontSize: '40px', marginBottom: '15px' }}>💬</div>
              <h3 style={{ marginBottom: '10px' }}>24/7 Support</h3>
              <p style={{ color: '#666' }}>Always here to help</p>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

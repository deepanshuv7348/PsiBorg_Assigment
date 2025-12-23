import { memo } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../store/slices/cartSlice'

function ProductCard({ product }) {
  const dispatch = useDispatch()

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    for (let i = 0; i < 5; i++) {
      stars.push(i < fullStars ? '★' : '☆')
    }
    return stars.join('')
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart(product))
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-wrapper">
        {product.rating?.rate >= 4.5 && <span className="product-badge">Top Rated</span>}
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-rating">
          <span className="stars">{renderStars(product.rating?.rate || 0)}</span>
          <span className="rating-count">({product.rating?.count || 0})</span>
        </div>
        <div className="product-footer">
          <p className="product-price">{formatPrice(product.price)}</p>
          <button className="add-cart-btn" onClick={handleAddToCart} title="Add to cart">
            +
          </button>
        </div>
      </div>
    </Link>
  )
}

export default memo(ProductCard)

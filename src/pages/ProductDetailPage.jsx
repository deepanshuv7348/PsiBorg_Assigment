import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useGetProductQuery, useDeleteProductMutation } from '../store/api/productsApi'
import { addToCart } from '../store/slices/cartSlice'
import ConfirmModal from '../components/ConfirmModal'
import Toast from '../components/Toast'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { data: product, isLoading, error } = useGetProductQuery(Number(id))
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()
  
  const [quantity, setQuantity] = useState(1)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [toast, setToast] = useState(null)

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

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product))
    }
    setToast({ message: `Added ${quantity} item(s) to cart`, type: 'success' })
  }

  const handleDelete = async () => {
    try {
      await deleteProduct(Number(id)).unwrap()
      setToast({ message: 'Product deleted successfully', type: 'success' })
      setTimeout(() => navigate('/products'), 1500)
    } catch {
      setToast({ message: 'Failed to delete product', type: 'error' })
    }
    setShowDeleteConfirm(false)
  }

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p className="loading-text">Loading product...</p>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Product not found</h2>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container product-detail-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`}>{product.category}</Link>
        <span>/</span>
        <span>{product.title.substring(0, 30)}...</span>
      </div>

      <div className="product-detail-grid">
        <div className="product-gallery">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-detail-info">
          <span className="product-detail-category">{product.category}</span>
          <h1>{product.title}</h1>
          
          <div className="product-detail-rating">
            <div className="rating-score">
              <span className="stars">{renderStars(product.rating?.rate || 0)}</span>
              <span>{product.rating?.rate?.toFixed(1) || 'N/A'}</span>
            </div>
            <span className="rating-reviews">{product.rating?.count || 0} reviews</span>
          </div>

          <p className="product-detail-price">{formatPrice(product.price)}</p>

          <p className="product-detail-description">{product.description}</p>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>
          </div>

          <div className="product-actions">
            <button className="btn btn-primary" onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
            <Link to={`/product/${id}/edit`} className="btn btn-secondary">
              ✏️ Edit
            </Link>
            <button className="btn btn-danger" onClick={() => setShowDeleteConfirm(true)}>
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <ConfirmModal
          title="Delete Product"
          message={`Are you sure you want to delete "${product.title}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
          isLoading={isDeleting}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

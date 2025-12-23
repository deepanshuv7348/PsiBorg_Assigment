import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useGetProductQuery, useUpdateProductMutation } from '../store/api/productsApi'
import Toast from '../components/Toast'

export default function EditProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading } = useGetProductQuery(Number(id))
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation()
  
  const [formData, setFormData] = useState({
    title: '',
    price: 0,
    description: '',
    category: '',
  })
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
      })
    }
  }, [product])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateProduct({ id: Number(id), ...formData }).unwrap()
      setToast({ message: 'Product updated successfully', type: 'success' })
      setTimeout(() => navigate(`/product/${id}`), 1500)
    } catch {
      setToast({ message: 'Failed to update product', type: 'error' })
    }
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

  if (!product) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Product not found</h2>
          <Link to="/products" className="btn btn-primary">Back to Products</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container edit-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <Link to={`/product/${id}`}>{product.title.substring(0, 20)}...</Link>
        <span>/</span>
        <span>Edit</span>
      </div>

      <form className="edit-form" onSubmit={handleSubmit}>
        <h1>Edit Product</h1>
        
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($)</label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelry</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            required
          />
        </div>

        <div className="product-actions">
          <button type="submit" className="btn btn-primary" disabled={isUpdating}>
            {isUpdating ? 'Saving...' : '💾 Save Changes'}
          </button>
          <Link to={`/product/${id}`} className="btn btn-secondary">
            Cancel
          </Link>
        </div>
      </form>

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

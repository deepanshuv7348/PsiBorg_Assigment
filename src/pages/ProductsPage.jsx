import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useGetProductsQuery, useGetCategoriesQuery } from '../store/api/productsApi'
import ProductCard from '../components/ProductCard'

const ITEMS_PER_PAGE = 10

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: products, isLoading, error, refetch } = useGetProductsQuery()
  const { data: categories } = useGetCategoriesQuery()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)
  const [sortBy, setSortBy] = useState('default')
  const loaderRef = useRef(null)
  
  const selectedCategory = searchParams.get('category') || ''

  const filteredProducts = useMemo(() => {
    if (!products) return []
    
    let filtered = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered = [...filtered].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
        break
      case 'name':
        filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title))
        break
      default:
        break
    }

    return filtered
  }, [products, searchQuery, selectedCategory, sortBy])

  const visibleProducts = useMemo(() => {
    return filteredProducts.slice(0, visibleCount)
  }, [filteredProducts, visibleCount])

  const hasMore = visibleCount < filteredProducts.length

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setVisibleCount((prev) => prev + ITEMS_PER_PAGE)
        }
      },
      { threshold: 0.1 }
    )

    if (loaderRef.current) {
      observer.observe(loaderRef.current)
    }

    return () => observer.disconnect()
  }, [hasMore])

  // Reset visible count when filters change
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value)
    setVisibleCount(ITEMS_PER_PAGE)
  }, [])

  const handleCategoryChange = useCallback((e) => {
    const value = e.target.value
    if (value) {
      setSearchParams({ category: value })
    } else {
      setSearchParams({})
    }
    setVisibleCount(ITEMS_PER_PAGE)
  }, [setSearchParams])

  const handleSortChange = useCallback((e) => {
    setSortBy(e.target.value)
    setVisibleCount(ITEMS_PER_PAGE)
  }, [])

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p className="loading-text">Loading products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Failed to load products</h2>
          <p>{error.message || 'Something went wrong'}</p>
          <button className="btn btn-primary" onClick={() => refetch()}>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1 style={{ fontSize: '32px', margin: '30px 0', color: '#1a1a2e' }}>
        {selectedCategory ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}` : 'All Products'}
      </h1>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        <select
          className="category-select"
          value={selectedCategory}
          onChange={handleCategoryChange}
        >
          <option value="">All Categories</option>
          {categories?.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
        <select
          className="sort-select"
          value={sortBy}
          onChange={handleSortChange}
        >
          <option value="default">Sort by: Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name: A-Z</option>
        </select>
      </div>

      <p style={{ marginBottom: '20px', color: '#666' }}>
        Showing {visibleProducts.length} of {filteredProducts.length} products
      </p>

      {filteredProducts.length === 0 ? (
        <div className="error-state">
          <h2>No products found</h2>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Infinite scroll loader */}
          {hasMore && (
            <div ref={loaderRef} className="infinite-scroll-loader">
              <div className="spinner"></div>
              <p>Loading more products...</p>
            </div>
          )}

          {!hasMore && filteredProducts.length > ITEMS_PER_PAGE && (
            <p style={{ textAlign: 'center', padding: '30px', color: '#666' }}>
              You've reached the end of the list
            </p>
          )}
        </>
      )}
    </div>
  )
}

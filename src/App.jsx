import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsLoggedIn } from './store/slices/authSlice'
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/Login'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import EditProductPage from './pages/EditProductPage'
import CartPage from './pages/CartPage'

function Layout({ children }) {
  return (
    <>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 300px)' }}>{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  const isLoggedIn = useSelector(selectIsLoggedIn)

  // If not logged in, redirect all routes to login
  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/" element={<Layout><HomePage /></Layout>} />
      <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
      <Route path="/product/:id" element={<Layout><ProductDetailPage /></Layout>} />
      <Route path="/product/:id/edit" element={<Layout><EditProductPage /></Layout>} />
      <Route path="/cart" element={<Layout><CartPage /></Layout>} />
    </Routes>
  )
}

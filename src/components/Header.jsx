import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout, selectIsLoggedIn, selectUser } from '../store/slices/authSlice'
import { selectCartCount } from '../store/slices/cartSlice'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isLoggedIn = useSelector(selectIsLoggedIn)
  const user = useSelector(selectUser)
  const cartCount = useSelector(selectCartCount)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
    setMenuOpen(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo" onClick={closeMenu}>
          🛍️ <span>ShopHub</span>
        </Link>

        <button 
          className={`menu-toggle ${menuOpen ? 'active' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
          <Link to="/products" className="nav-link" onClick={closeMenu}>Products</Link>
          
          {isLoggedIn && (
            <>
              <Link to="/cart" className="cart-icon" onClick={closeMenu}>
                🛒
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
              
              <div className="user-menu">
                <span className="user-name">Hi, {user}</span>
                <button className="btn btn-sm btn-outline" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </>
          )}
          
          {!isLoggedIn && (
            <Link to="/login" className="btn btn-sm btn-primary" onClick={closeMenu}>Sign In</Link>
          )}
        </nav>

        {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
      </div>
    </header>
  )
}

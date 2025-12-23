import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'
import { selectIsLoggedIn } from '../store/slices/authSlice'

export default function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector(selectIsLoggedIn)
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

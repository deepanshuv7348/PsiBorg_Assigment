import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: sessionStorage.getItem('isLoggedIn') === 'true',
    user: sessionStorage.getItem('user') || null,
  },
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true
      state.user = action.payload
      sessionStorage.setItem('isLoggedIn', 'true')
      sessionStorage.setItem('user', action.payload)
    },
    logout: (state) => {
      state.isLoggedIn = false
      state.user = null
      sessionStorage.removeItem('isLoggedIn')
      sessionStorage.removeItem('user')
    },
  },
})

export const { login, logout } = authSlice.actions
export const selectIsLoggedIn = (state) => state.auth.isLoggedIn
export const selectUser = (state) => state.auth.user
export default authSlice.reducer

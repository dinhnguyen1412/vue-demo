import { ref, computed } from 'vue'
import type { User } from '../types'

// Mock user data
const mockUser: User = {
  id: '1',
  username: 'admin',
  email: 'admin@company.com',
  role: 'admin',
  fullName: 'Admin User',
  avatar: null,
  permissions: ['read', 'write', 'admin']
}

const currentUser = ref<User | null>(null)
const isAuthenticated = ref(false)

const initAuth = () => {
  // Simulate checking if user is already logged in
  const savedUser = localStorage.getItem('user')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
    isAuthenticated.value = true
  } else {
    // For demo purposes, auto-login as admin
    currentUser.value = mockUser
    isAuthenticated.value = true
    localStorage.setItem('user', JSON.stringify(mockUser))
  }
}

const login = async (email: string, password: string) => {
  // Simulate API call
  if (email === 'admin@company.com' && password === 'admin123') {
    currentUser.value = mockUser
    isAuthenticated.value = true
    localStorage.setItem('user', JSON.stringify(mockUser))
    return { success: true }
  } else if (email === 'user@company.com' && password === 'user123') {
    const regularUser: User = {
      id: '2',
      username: 'user',
      email: 'user@company.com',
      role: 'employee',
      fullName: 'Regular User',
      avatar: null,
      permissions: ['read']
    }
    currentUser.value = regularUser
    isAuthenticated.value = true
    localStorage.setItem('user', JSON.stringify(regularUser))
    return { success: true }
  }
  
  return { success: false, error: 'Invalid credentials' }
}

const logout = async () => {
  currentUser.value = null
  isAuthenticated.value = false
  localStorage.removeItem('user')
}

const hasPermission = (permission: string) => {
  return currentUser.value?.permissions.includes(permission) || false
}

const isAdmin = computed(() => currentUser.value?.role === 'admin')

// Export a function that returns all the auth properties
export const useAuth = () => {
  return {
    currentUser,
    isAuthenticated,
    initAuth,
    login,
    logout,
    hasPermission,
    isAdmin
  }
}

// Also export individual properties for backward compatibility
export {
  currentUser,
  isAuthenticated,
  initAuth,
  login,
  logout,
  hasPermission,
  isAdmin
} 
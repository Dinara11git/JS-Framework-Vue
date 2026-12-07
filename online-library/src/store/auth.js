import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../actions/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user')) || null)
  const token = ref(localStorage.getItem('token') || null)

  const isAuthenticated = ref(!!token.value)

  function login(userData) {
    const { password, ...safeUser } = userData

    user.value = safeUser
    token.value = 'demo-token'
    isAuthenticated.value = true

    localStorage.setItem('user', JSON.stringify(safeUser))
    localStorage.setItem('token', token.value)
  }

  async function register(userData) {
    const response = await api.post('/users', {
      ...userData,
      role: 'user'
    })

    login(response.data)
    return response.data
  }
  
async function loginWithCredentials(email, password) {
  const response = await api.get('/users', {
    params: {
      email
    }
  })

  const foundUser = response.data.find(
    user => user.password === password
  )

  if (!foundUser) {
    throw new Error('Invalid email or password')
  }

  login(foundUser)
}

  function logout() {
    user.value = null
    token.value = null
    isAuthenticated.value = false

    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    loginWithCredentials,
    logout
  }
})
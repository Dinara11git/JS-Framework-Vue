import { defineStore } from 'pinia'
import { loginUser } from '../actions/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token)
  },

  actions: {
    async login(email, password) {
      const userData = await loginUser(email, password)

      this.user = userData
      this.token = userData.token

      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', userData.token)

      return userData
    },

    logout() {
      this.user = null
      this.token = null

      localStorage.removeItem('user')
      localStorage.removeItem('token')
    }
  }
})
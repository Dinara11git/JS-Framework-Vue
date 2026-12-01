import { defineStore } from 'pinia'

const TOKEN_KEY = 'studenthub-token'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem(TOKEN_KEY) || null,
  }),

  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },

  actions: {
    login(email, password) {
      // Demo authentication: no backend is included in this SIS project.
      if (!email?.trim() || password !== '123456') {
        throw new Error('Invalid email or password.')
      }

      const token = `demo-access-token-${Date.now()}`
      this.token = token
      localStorage.setItem(TOKEN_KEY, token)
      return token
    },

    logout() {
      this.token = null
      localStorage.removeItem(TOKEN_KEY)
    },
  },
})

import { defineStore } from 'pinia'
import api from '../api/client'

export const useAuthStore = defineStore('auth', {
  state: () => ({ token: localStorage.getItem('nuvia_token') || '', user: null, loading: false }),
  getters: { isAuthenticated: state => Boolean(state.token) },
  actions: {
    setSession(data) {
      this.token = data.access_token
      this.user = data.user
      localStorage.setItem('nuvia_token', data.access_token)
    },
    async register(payload) {
      const { data } = await api.post('/auth/register', payload)
      this.setSession(data)
    },
    async login(payload) {
      const { data } = await api.post('/auth/login', payload)
      this.setSession(data)
    },
    async loadMe() {
      if (!this.token) return
      try { const { data } = await api.get('/auth/me'); this.user = data }
      catch { this.logout() }
    },
    logout() {
      this.token = ''; this.user = null
      localStorage.removeItem('nuvia_token')
    }
  }
})

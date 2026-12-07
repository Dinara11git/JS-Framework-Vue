
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://6b15d10c4dc1db2e1e16f80b.mockapi.io',
  headers: {
    'Content-Type': 'application/json'
  }
})

export default api

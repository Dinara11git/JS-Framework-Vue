
import api from './api'

export async function getMessages() {
  const response = await api.get('/messages')
  return response.data
}

export async function createMessage(messageData) {
  const response = await api.post('/messages', messageData)
  return response.data
}

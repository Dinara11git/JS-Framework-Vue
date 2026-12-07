
import api from './api'

export async function loginUser(email, password) {
  const response = await api.get('/users', {
    params: {
      email,
      password
    }
  })

  const users = response.data

  if (users.length === 0) {
    throw new Error('Incorrect email or password')
  }

  const user = users[0]
  const token = crypto.randomUUID()

  await api.put(`/users/${user.id}`, {
    ...user,
    token
  })

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    token
  }
}

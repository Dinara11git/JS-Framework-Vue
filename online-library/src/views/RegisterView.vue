<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const rules = {
  name: [
    { required: true, message: 'Please enter your name' }
  ],
  email: [
    { required: true, message: 'Please enter your email' },
    { type: 'email', message: 'Please enter a valid email' }
  ],
  password: [
    { required: true, message: 'Please enter your password' },
    { min: 6, message: 'Password must be at least 6 characters' }
  ]
}

async function handleRegister() {
  loading.value = true
  error.value = ''

  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value
    })

    router.push('/books')
  } catch (err) {
    error.value = 'Registration failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="register-page">
    <a-card title="Create Account" class="register-card">
      <a-form
        :model="{ name, email, password }"
        :rules="rules"
        layout="vertical"
        @finish="handleRegister"
      >
        <a-form-item label="Name" name="name">
          <a-input v-model:value="name" placeholder="Enter your name" />
        </a-form-item>

        <a-form-item label="Email" name="email">
          <a-input v-model:value="email" placeholder="Enter your email" />
        </a-form-item>

        <a-form-item label="Password" name="password">
          <a-input-password
            v-model:value="password"
            placeholder="Enter your password"
          />
        </a-form-item>

        <a-alert
          v-if="error"
          :message="error"
          type="error"
          show-icon
          style="margin-bottom: 15px"
        />

        <a-button
          type="primary"
          html-type="submit"
          block
          :loading="loading"
        >
          Register
        </a-button>
      </a-form>

      <p style="margin-top: 15px">
        Already have an account?
        <router-link to="/login">Login</router-link>
      </p>
    </a-card>
  </div>
</template>

<style scoped>
.register-page {
  padding: 30px;
}

.register-card {
  max-width: 400px;
  margin: 50px auto;
}
</style>
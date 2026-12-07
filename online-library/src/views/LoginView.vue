<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: ''
})

const loading = ref(false)
const error = ref('')

const rules = {
  email: [
    { required: true, message: 'Please enter your email' },
    { type: 'email', message: 'Please enter a valid email' }
  ],
  password: [
    { required: true, message: 'Please enter your password' }
  ]
}

async function handleLogin() {
  loading.value = true
  error.value = ''

  try {
    await authStore.loginWithCredentials(
      form.email,
      form.password
    )

    router.push('/books')
  } catch (err) {
    error.value = 'Invalid email or password'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <a-card title="Welcome Back" class="login-card">
      <a-form
        :model="form"
        :rules="rules"
        layout="vertical"
        @finish="handleLogin"
      >
        <a-form-item label="Email" name="email">
          <a-input
            v-model:value="form.email"
            placeholder="Enter your email"
          />
        </a-form-item>

        <a-form-item label="Password" name="password">
          <a-input-password
            v-model:value="form.password"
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
          Login
        </a-button>
      </a-form>

      <p style="margin-top: 15px">
        Don't have an account?
        <router-link to="/register">Register</router-link>
      </p>
    </a-card>
  </div>
</template>

<style scoped>
.login-page {
  padding: 30px;
}

.login-card {
  max-width: 400px;
  margin: 50px auto;
}
</style>
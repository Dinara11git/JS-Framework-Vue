
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

async function handleLogin() {
  errorMessage.value = ''
  loading.value = true

  try {
    await authStore.login(email.value, password.value)

    router.push('/')
  } catch (error) {
    console.error('Login error:', error)
    errorMessage.value =
      error.response?.data?.message ||
      error.message ||
      'Incorrect email or password'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <a-card title="Telegram Clone" class="login-card">
      <a-form layout="vertical">
        <a-form-item label="Email">
          <a-input
            v-model:value="email"
            placeholder="Enter your email"
          />
        </a-form-item>

        <a-form-item label="Password">
          <a-input-password
            v-model:value="password"
            placeholder="Enter your password"
          />
        </a-form-item>

        <a-alert
          v-if="errorMessage"
          :message="errorMessage"
          type="error"
          show-icon
          class="error-message"
        />

        <a-button
          type="primary"
          block
          :loading="loading"
          :disabled="!email || !password"
          @click="handleLogin"
        >
          Login
        </a-button>
      </a-form>
    </a-card>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f0f2f5;
}

.login-card {
  width: 380px;
}

.error-message {
  margin-bottom: 16px;
}
</style>

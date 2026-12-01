<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const loading = ref(false)
const error = ref('')
const form = reactive({
  email: 'student@example.com',
  password: '123456',
})

function login() {
  error.value = ''

  if (!form.email.trim() || !form.password) {
    error.value = 'Please enter your email and password.'
    return
  }

  loading.value = true
  try {
    authStore.login(form.email, form.password)
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/dashboard'
    router.replace(redirect)
  } catch (e) {
    error.value = e.message || 'Could not sign in. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <a-card class="login-card">
      <div class="login-brand">StudentHub</div>
      <a-typography-paragraph class="muted" style="text-align:center">
        Sign in to your student account
      </a-typography-paragraph>

      <a-alert
        v-if="error"
        type="error"
        :message="error"
        show-icon
        style="margin-bottom:16px"
      />

      <a-form :model="form" layout="vertical" @finish="login">
        <a-form-item label="Email">
          <a-input
            v-model:value="form.email"
            size="large"
            placeholder="student@example.com"
            autocomplete="username"
          />
        </a-form-item>

        <a-form-item label="Password">
          <a-input-password
            v-model:value="form.password"
            size="large"
            placeholder="Password"
            autocomplete="current-password"
            @press-enter="login"
          />
        </a-form-item>

        <a-button
          type="primary"
          block
          size="large"
          :loading="loading"
          @click="login"
        >
          Sign in
        </a-button>
      </a-form>

      <a-divider />
      <a-typography-text type="secondary">
        Demo login: <b>student@example.com</b><br />
        Demo password: <b>123456</b>
      </a-typography-text>
    </a-card>
  </div>
</template>

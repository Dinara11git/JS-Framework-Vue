<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const form = reactive({
  email: 'student@example.com',
  password: '123456',
})

function login() {
  error.value = ''

  if (!form.email.trim() || form.password !== '123456') {
    error.value = 'Please enter an email and the demo password 123456.'
    return
  }

  loading.value = true
  try {
    localStorage.setItem('studenthub-auth', 'true')
    router.replace('/dashboard')
  } catch (e) {
    error.value = 'Could not sign in. Please try again.'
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

      <a-form :model="form" layout="vertical">
        <a-form-item label="Email">
          <a-input
            v-model:value="form.email"
            size="large"
            placeholder="student@example.com"
          />
        </a-form-item>

        <a-form-item label="Password">
          <a-input-password
            v-model:value="form.password"
            size="large"
            placeholder="Password"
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

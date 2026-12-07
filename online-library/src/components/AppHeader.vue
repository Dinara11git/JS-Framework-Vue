
<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <header>
    <nav>
      <router-link to="/books">Books</router-link>
      <router-link to="/my-library">My Library</router-link>
      <router-link
  v-if="authStore.user?.role === 'admin'"
  to="/admin"
>
  Admin Panel
</router-link>


      <span v-if="authStore.isAuthenticated">
  {{ authStore.user?.name }} ({{ authStore.user?.role }})
</span>

      <router-link
        v-if="!authStore.isAuthenticated"
        to="/login"
      >
        Login
      </router-link>

      <router-link
        v-if="!authStore.isAuthenticated"
        to="/register"
      >
        Register
      </router-link>

      <a-button
        v-if="authStore.isAuthenticated"
        type="link"
        @click="handleLogout"
      >
        Logout
      </a-button>
    </nav>
  </header>
</template>

<style scoped>
header {
  padding: 20px;
  background-color: #f0f2f5;
}

nav {
  display: flex;
  align-items: center;
  gap: 25px;
}

a {
  text-decoration: none;
  color: #333;
}
</style>

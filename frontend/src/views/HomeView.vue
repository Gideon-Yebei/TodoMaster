<template>
  <div>
    <div v-if="user">
      <p>First Name: {{ user.firstName }}</p>
      <p>Last Name: {{ user.lastName }}</p>
      <p>Email: {{ user.email }}</p>
      <p>Password: {{ user.password }}</p>
      <button @click="logout">Logout</button>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'

export default {
  setup() {
    const authStore = useAuthStore()
    return {
      user: authStore.user,
      logout: authStore.logout
    }
  }
}
</script>

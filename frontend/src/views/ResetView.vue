<template>
  <div>
    <h1 class="text-center">Reset Password</h1>
    <form @submit.prevent="resetPassword" class="mt-4">
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" v-model="email" class="form-control" required />
      </div>
      <button type="submit" class="btn btn-primary">Reset Password</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: ''
    }
  },
  methods: {
    resetPassword() {
      // Add your reset password logic here
    }
  }
}
</script>

<style>
/* Add any custom styles here */
</style>

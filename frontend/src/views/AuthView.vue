<template>
  <div class="AuthView d-flex align-items-center justify-content-center vh-100">
    <div class="overflow-hidden bg-info container rounded-3 shadow">
      <div class="text-center py-3">
        <div v-if="showLogin" class="LoginHeader">
          <h1 class="">Login</h1>
          <h2 class="">To Your Account!</h2>
          <p class="">Enter your credentials to login to your account.</p>
        </div>
        <div v-if="!showLogin" class="SignupHeader">
          <h1 class="">Signup</h1>
          <h2 class="">Create Todo Account!</h2>
          <p class="">Fill in the form below to create a new account.</p>
        </div>
      </div>
      <div class="bg-light h-100 rounded-3 row">
        <div class="card-body bg-success bg-gradient rounded-3 p-4">
          <div class="row justify-content-center">
            <div class="col">
              <MDBBtn
                :class="{
                  'rounded-2': true,
                  'btn-primary': showLogin,
                  active: showLogin,
                  'w-100': true,
                  border: 0
                }"
                class="btn btn-lg shadow-2"
                @click="showLogin = true"
              >
                Login
              </MDBBtn>
            </div>
            <div class="col">
              <MDBBtn
                data-mdb-ripple-init
                type="button"
                :class="{
                  'rounded-2': true,
                  'btn-primary': !showLogin,
                  active: !showLogin,
                  'w-100': true
                }"
                class="btn btn-lg shadow-2"
                @click="showLogin = false"
              >
                Signup
              </MDBBtn>
            </div>
          </div>
          <div class="my-4">
            <form
              v-if="showLogin"
              @submit.prevent="login({ email, password })"
              class="form-floating"
            >
              <div class="form-floating mb-3">
                <input
                  v-model="email"
                  type="email"
                  class="form-control"
                  id="emailAddress"
                  placeholder="name@johndoe@gmail.com"
                />
                <label for="emailAddress">Email address</label>
              </div>
              <div class="form-floating">
                <input
                  v-model="password"
                  type="password"
                  class="form-control"
                  id="password"
                  placeholder="Password"
                />
                <label for="password">Password</label>
              </div>
              <div class="my-3">
                <div class="form-check mb-md-0">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value=""
                    id="loginCheck"
                    v-model="rememberMe"
                  />
                  <label class="form-check-label" for="loginCheck"> Remember me </label>
                </div>
              </div>
              <div class="my-3">
                <MDBBtn
                  :disabled="!email || !password"
                  data-mdb-button-init
                  data-mdb-ripple-init
                  class="btn btn-primary shadow-1 btn-lg btn-block w-100"
                  type="submit"
                >
                  Login
                </MDBBtn>
              </div>
              <hr class="" />
              <div class="col">
                <!-- reset password -->
                <router-link to="/reset" class="text-info">
                  <span class="text-info">Forgot password?</span>
                </router-link>
              </div>
            </form>

            <form v-if="!showLogin" @submit.prevent="signup" class="form-floating">
              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  id="firstName"
                  placeholder="John"
                  v-model="firstName"
                />
                <label for="firstName">First Name</label>
              </div>
              <div class="form-floating mb-3">
                <input
                  type="text"
                  class="form-control"
                  id="lastName"
                  placeholder="Doe"
                  v-model="lastName"
                />
                <label for="lastName">Last Name</label>
              </div>
              <div class="form-floating mb-3">
                <input
                  v-model="email"
                  type="email"
                  class="form-control"
                  id="emailAddress"
                  placeholder="johndoe@gmail.com"
                />
                <label for="emailAddress">Email</label>
              </div>
              <div class="form-floating mb-3">
                <input
                  type="password"
                  class="form-control"
                  id="password"
                  placeholder="password"
                  v-model="password"
                />
                <label for="password">Password</label>
              </div>
              <div class="my-3">
                <div class="form-check mb-md-0">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    value=""
                    id="signupCheck"
                    v-model="termsAccepted"
                  />
                  <label class="form-check-label" for="signupCheck">
                    I accept the
                    <router-link to="/terms" class="text-info">
                      <span class="text-info"> terms and conditions </span>
                    </router-link>
                  </label>
                </div>
              </div>
              <div class="my-3">
                <MDBBtn
                  :disabled="!firstName || !lastName || !email || !password || !termsAccepted"
                  data-mdb-button-init
                  data-mdb-ripple-init
                  class="btn btn-primary shadow-1 btn-lg btn-block w-100"
                  type="submit"
                >
                  Sign Me Up
                </MDBBtn>
              </div>
              <hr />

              <small id="emailHelp" class="form-text text-muted"
                >We'll never share your email with anyone else.</small
              >
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { useAuthStore } from '@/stores/auth'
import { MDBBtn } from 'mdb-vue-ui-kit'
import { ref, onMounted } from 'vue' // Import onMounted

export default {
  components: {
    MDBBtn
  },

  setup() {
    const auth = useAuthStore()
    const showLogin = ref(true)
    const firstName = ref('')
    const lastName = ref('')
    const email = ref('')
    const password = ref('')
    const rememberMe = ref(false)
    const termsAccepted = ref(false)

    const login = () => {
      auth.login({ email: email.value, password: password.value, rememberMe: rememberMe.value })
      if (rememberMe.value) {
        localStorage.setItem('email', email.value)
      } else {
        localStorage.removeItem('email')
      }
    }

    const signup = () => {
      auth.signup({
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        password: password.value
      })
      if (termsAccepted.value) {
        localStorage.setItem('email', email.value)
      } else {
        localStorage.removeItem('email')
      }
    }

    onMounted(async () => {
      console.log('AuthView mounted')
      try {
        await auth.checkLoginStatus()
      } catch (error) {
        console.error('Error checking login status:', error)
      }
    })

    return {
      showLogin,
      firstName,
      lastName,
      email,
      password,
      rememberMe,
      termsAccepted,
      login,
      signup
    }
  },

  created() {
    console.log('AuthView created')
  },

  updated() {
    console.log('AuthView updated')
  }
}
</script>

<style scoped>
.AuthView {
  max-width: 600px; /* Adjust this value as needed */
  margin: auto;
}

@media (min-width: 992px) {
  /* This is the breakpoint for large screens in Bootstrap */
  .AuthView {
    width: 80%; /* Adjust this value as needed */
  }
}
</style>

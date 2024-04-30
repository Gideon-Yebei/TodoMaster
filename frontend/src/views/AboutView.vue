<template>
  <section class="vh-100">
    <div class="container bg-transparent py-5 h-100">
      <div class="row d-flex justify-content-center align-items-center h-100">
        <div class="col-12 col-md-8 col-lg-6 col-xl-5">
          <div class="card" style="border-radius: 1rem">
            <div class="card-body bg-success bg-gradient rounded-4 p-4">
              <div class="text-center">
                <div v-if="showLogin" class="">
                  <h1 class="">Login</h1>
                  <h2>To Your Account!</h2>
                  <p class="">Enter your credentials to login to your account.</p>
                </div>
                <div v-if="!showLogin" class="">
                  <h1 class="">Signup</h1>
                  <h2>Create Todo Account!</h2>
                  <p class="">Fill in the form below to create a new account.</p>
                </div>
              </div>
              <div
                class="row justify-content-center bg-secondary bg-gradient py-2 px-0 rounded-pill"
              >
                <div class="col">
                  <MDBBtn
                    :class="{
                      'rounded-pill': true,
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
                      'rounded-pill': true,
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
                <!-- <form  >
                  <div data-mdb-input-init class="form-floating form-outline mb-4">
                    <input
                      type="email"
                      class="form-control border border-secondary rounded-4 px-3"
                      id="floatingInput"
                      placeholder="name@example.com"
                    />
                    <label for="floatingInput">Email address</label>
                  </div>

                  <div data-mdb-input-init class="form-floating form-outline mb-4">
                    <input
                      v-model="password"
                      type="password"
                      id="typePasswordX-2"
                      class="form-control form-control-lg border border-secondary rounded-pill bg-transparent px-4"
                    />
                    <label class="form-label" for="typePasswordX-2">Password</label>
                  </div>

                  <div class="row mb-4">
                    <div class="col-md-6 d-flex justify-content-start">
                      <div class="form-check mb-3 mb-md-0">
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

                    <div class="col-md-6 d-flex justify-content-end">
                      <a href="#!">Forgot password?</a>
                    </div>
                  </div>

                  <MDBBtn
                    :disabled="!email || !password"
                    data-mdb-button-init
                    data-mdb-ripple-init
                    class="btn btn-primary shadow-2 btn-lg btn-block w-100 rounded-pill"
                    type="submit"
                  >
                    Login
                  </MDBBtn>

                  <hr class="my-4" />
                </form> -->
                <form class="form-floating">
                  <div class="form-floating mb-3">
                    <input
                      type="email"
                      class="form-control"
                      id="floatingInput"
                      placeholder="name@example.com"
                    />
                    <label for="floatingInput">Email address</label>
                  </div>
                  <div class="form-floating">
                    <input
                      type="password"
                      class="form-control"
                      id="floatingPassword"
                      placeholder="Password"
                    />
                    <label for="floatingPassword">Password</label>
                  </div>
                </form>
                <form v-if="!showLogin" @submit.prevent="signup">
                  <!-- Your signup form fields here -->
                  <div data-mdb-input-init class="form-floating form-outline mb-4">
                    <input
                      v-model="firstName"
                      type="text"
                      id="firstName"
                      class="form-control form-control-lg border border-secondary rounded-pill bg-transparent px-4"
                    />
                    <label class="form-label" for="firstName">First Name</label>
                  </div>

                  <div data-mdb-input-init class="form-floating form-outline mb-4">
                    <input
                      v-model="lastName"
                      type="text"
                      id="lastName"
                      class="form-control form-control-lg border border-secondary rounded-pill bg-transparent px-4"
                    />
                    <label class="form-label" for="lastName">Last Name</label>
                  </div>

                  <div data-mdb-input-init class="form-floating form-outline mb-4">
                    <input
                      v-model="email"
                      type="email"
                      id="typeEmailX-2"
                      class="form-control form-control-lg border border-secondary rounded-pill bg-transparent px-4"
                    />
                    <label class="form-label" for="typeEmailX-2">Email</label>
                  </div>

                  <div data-mdb-input-init class="form-floating form-outline mb-4">
                    <input
                      v-model="password"
                      type="password"
                      id="typePasswordX-2"
                      class="form-control form-control-lg border border-secondary rounded-pill bg-transparent px-4"
                    />
                    <label class="form-label" for="typePasswordX-2">Password</label>
                  </div>

                  <!-- Checkbox -->
                  <div class="form-check d-flex justify-content-start mb-4">
                    <input
                      class="form-check-input me-2"
                      type="checkbox"
                      value=""
                      id="terms"
                      v-model="termsAccepted"
                    />
                    <label class="form-check-label" for="terms"
                      >I agree to the terms and conditions</label
                    >
                  </div>

                  <MDBBtn
                    :disabled="!firstName || !lastName || !email || !password || !termsAccepted"
                    data-mdb-button-init
                    data-mdb-ripple-init
                    class="btn btn-primary shadow-1 btn-lg btn-block w-100 rounded-pill"
                    type="submit"
                  >
                    Signup
                  </MDBBtn>

                  <hr class="my-4" />

                  <small id="emailHelp" class="form-text text-muted"
                    >We'll never share your email with anyone else.</small
                  >
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { MDBBtn } from 'mdb-vue-ui-kit'
export default {
  data() {
    return {
      showLogin: true,
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      rememberMe: false,
      termsAccepted: false
    }
  },
  components: {
    MDBBtn
  },
  methods: {
    signup() {
      // Your signup logic here
    },
    login() {
      // Your login logic here
    }
  }
}
</script>

<style scoped>
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
input:-webkit-autofill:active {
  transition: background-color 5000s ease-in-out 0s;
  -webkit-text-fill-color: #ffffff !important;
}
</style>

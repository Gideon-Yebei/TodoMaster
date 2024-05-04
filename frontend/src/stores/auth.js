import router from '@/router' // import your router instance
import axios from 'axios'
import { defineStore } from 'pinia'

/**
 * Auth store for handling authentication.
 */
export const useAuthStore = defineStore({
  id: 'auth',
  state: () => ({
    /**
     * Currently logged in user.
     * @type {Object|null}
     */
    user: null
  }),
  actions: {
    /**
     * Performs the login process.
     * @param {Object} params - Login parameters.
     * @param {string} params.email - User's email.
     * @param {string} params.password - User's password.
     * @param {boolean} params.rememberMe - Whether to remember the user.
     */
    async login({ email, password, rememberMe }) {
      try {
        console.log('Starting login process...') // TODO: Remove this line
        const response = await axios.post('http://localhost:3000/login', {
          email,
          password
        })

        if (response.status === 200) {
          console.log('Login successful, setting user...') // TODO: Remove this line
          this.user = response.data.user
          if (rememberMe) {
            console.log('Remember me is checked, saving email and token to cookie...') // TODO: Remove this line
            // Save email and token to cookie
            document.cookie = `email_${email}=${email}; path=/`
            document.cookie = `token_${email}=${response.data.token}; path=/`
          } else {
            console.log('Remember me is not checked, removing email and token from cookie...') // TODO: Remove this line
            // Remove email and token from cookie
            document.cookie = `email_${email}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
            document.cookie = `token_${email}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
          }

          // Navigate to /home
          router.push('/home')
        } else {
          console.log('Login failed, server response:', response.data) // TODO: Remove this line
        }
      } catch (error) {
        console.error('Failed to log in:', error)
        // Handle error...
        if (error.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          console.log(error.response.data)
          console.log(error.response.status)
          console.log(error.response.headers)
        } else if (error.request) {
          // The request was made but no response was received
          console.log(error.request)
        } else {
          // Something happened in setting up the request that triggered an Error
          console.log('Error', error.message)
        }
        console.log(error.config)
      }
    },

    /**
     * Performs the signup process.
     * @param {Object} params - Signup parameters.
     * @param {string} params.firstName - User's first name.
     * @param {string} params.lastName - User's last name.
     * @param {string} params.email - User's email.
     * @param {string} params.password - User's password.
     */
    async signup({ firstName, lastName, email, password }) {
      try {
        console.log('Starting signup process...') // TODO: Remove this line
        const response = await axios.post('http://localhost:3000/signup', {
          firstName,
          lastName,
          email,
          password
        })

        if (response.status === 200) {
          console.log('Signup successful, setting user...') // TODO: Remove this line
          this.user = response.data.user
          console.log('Saving email to cookie...') // TODO: Remove this line
          // Save email to cookie
          document.cookie = `email_${email}=${email}; path=/`
          // Navigate to /home
          router.push('/home')
        } else {
          console.log('Signup failed, server response:', response.data) // TODO: Remove this line
        }
      } catch (error) {
        console.error('Failed to sign up:', error)
        // Handle error...
        if (error.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          console.log(error.response.data)
          console.log(error.response.status)
          console.log(error.response.headers)
        } else if (error.request) {
          // The request was made but no response was received
          console.log(error.request)
        } else {
          // Something happened in setting up the request that triggered an Error
          console.log('Error', error.message)
        }
        console.log(error.config)
      }
    },

    /**
     * Performs the logout process.
     */
    logout() {
      console.log('Logging out, removing user and email from local storage...') // TODO: Remove this line
      this.user = null
      localStorage.removeItem('email')
    }
  }
})
